const router = require("express").Router();
const crypto = require("crypto");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const ShippingSettings = require("../models/ShippingSettings");
const Discount = require("../models/Discount");
const { protect, adminOnly } = require("../middleware/auth");
const { createGatewayOrder, verifyPayment, verifyWebhookSignature, createRefund } = require("../services/razorpayService");
const { sendEmail } = require("../services/emailService");

async function releaseReservedStock(orderId) {
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      const order = await Order.findById(orderId).session(session);
      if (!order || !order.stockDeducted) return;

      for (const item of order.items) {
        if (!item.product) continue;
        await Product.updateOne(
          { _id: item.product },
          { $inc: { stock: item.quantity } },
          { session }
        );
      }

      order.stockDeducted = false;
      await order.save({ session });
    });
  } finally {
    await session.endSession();
  }
}

// Create order and reserve stock atomically.
router.post("/", async (req, res, next) => {
  let createdOrder;

  try {
    const { customer, shippingAddress, items, paymentMethod } = req.body;
    const couponCode = String(req.body.couponCode || "").trim().toUpperCase();

    if (
      !customer?.name || !customer?.email || !customer?.phone ||
      !shippingAddress?.address || !shippingAddress?.city ||
      !shippingAddress?.state || !shippingAddress?.pincode ||
      !Array.isArray(items) || !items.length ||
      !["cod", "razorpay"].includes(paymentMethod)
    ) {
      return res.status(400).json({ message: "Please provide complete checkout details" });
    }

    // Combine duplicate product IDs to avoid reserving the same line twice.
    const quantities = new Map();
    for (const item of items) {
      const productId = String(item.productId || "");
      const qty = Number(item.quantity);

      if (!mongoose.isValidObjectId(productId) || !Number.isInteger(qty) || qty < 1) {
        return res.status(400).json({ message: "Invalid product or quantity" });
      }

      quantities.set(productId, (quantities.get(productId) || 0) + qty);
    }

    const session = await mongoose.startSession();
    const verifiedItems = [];
    let subtotal = 0;

    try {
      await session.withTransaction(async () => {
        verifiedItems.length = 0;
        subtotal = 0;

        for (const [productId, qty] of quantities) {
          const product = await Product.findOne({
            _id: productId,
            isActive: true
          }).session(session);

          if (!product) {
            throw Object.assign(new Error("Product not found or unavailable"), { status: 400 });
          }

          const result = await Product.updateOne(
            { _id: product._id, isActive: true, stock: { $gte: qty } },
            { $inc: { stock: -qty } },
            { session }
          );

          if (result.modifiedCount !== 1) {
            throw Object.assign(new Error(`Insufficient stock for ${product.name}`), { status: 409 });
          }

          const matchingInput = items.find(
            item => String(item.productId) === productId
          );

          subtotal += product.price * qty;
          verifiedItems.push({
            product: product._id,
            name: product.name,
            image: product.image,
            size: String(matchingInput?.size || ""),
            quantity: qty,
            price: product.price
          });
        }

        const shippingConfig = await ShippingSettings.findOne({ key: "default" }).session(session);
        const freeThreshold = Number(shippingConfig?.freeShippingThreshold ?? 1999);
        const flatRate = Number(shippingConfig?.flatRate ?? 99);
        const shippingEnabled = shippingConfig?.enabled !== false;
        const shipping = !shippingEnabled || subtotal >= freeThreshold ? 0 : flatRate;
        let discountAmount = 0;
        if (couponCode) {
          const discount = await Discount.findOne({ code: couponCode }).session(session);
          const now = new Date();
          if (!discount || !discount.isActive ||
              (discount.startsAt && now < discount.startsAt) ||
              (discount.expiresAt && now > discount.expiresAt) ||
              (discount.usageLimit > 0 && discount.usedCount >= discount.usageLimit) ||
              subtotal < Number(discount?.minOrder || 0) ||
              (discount.type === "percentage" && discount.value > 100)) {
            throw Object.assign(new Error("Coupon is invalid, expired, or no longer available."), { status: 400 });
          }

          if (discount.type === "percentage") {
            const raw = subtotal * discount.value / 100;
            discountAmount = Math.min(Math.round(raw), discount.maxDiscount > 0 ? discount.maxDiscount : raw, subtotal);
          } else {
            discountAmount = Math.min(Number(discount.value), subtotal);
          }

          const usageFilter = { _id: discount._id };
          if (discount.usageLimit > 0) usageFilter.usedCount = { $lt: discount.usageLimit };
          const usage = await Discount.updateOne(usageFilter, { $inc: { usedCount: 1 } }, { session });
          if (usage.modifiedCount !== 1) {
            throw Object.assign(new Error("Coupon usage limit reached. Please try another coupon."), { status: 409 });
          }
        }

        const total = Math.max(0, subtotal + shipping - discountAmount);
        if (paymentMethod === "razorpay" && total < 1) {
          throw Object.assign(new Error("Online payment amount must be at least ?1."), { status: 400 });
        }
        const orderNumber = `LL-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

        const [order] = await Order.create([{
          orderNumber,
          customer,
          shippingAddress,
          items: verifiedItems,
          subtotal,
          shipping,
          discount: discountAmount,
          couponCode: couponCode || "",
          total,
          paymentMethod,
          paymentStatus: "pending",
          orderStatus: "placed",
          stockDeducted: true,
          shipment: { status: "pending" },
          shipmentHistory: [{
            status: "pending",
            description: "Your order has been received and is awaiting processing."
          }]
        }], { session });

        createdOrder = order;
      });
    } finally {
      await session.endSession();
    }

    if (paymentMethod === "razorpay") {
      try {
        const gatewayOrder = await createGatewayOrder(createdOrder.total, createdOrder.orderNumber);
        createdOrder.razorpayOrderId = gatewayOrder.id;
        await createdOrder.save();

        return res.status(201).json({
          orderId: createdOrder._id,
          orderNumber: createdOrder.orderNumber,
          amount: gatewayOrder.amount,
          currency: gatewayOrder.currency,
          subtotal: createdOrder.subtotal,
          shipping: createdOrder.shipping,
          discount: createdOrder.discount,
          total: createdOrder.total,
          razorpayOrderId: gatewayOrder.id,
          keyId: process.env.RAZORPAY_KEY_ID
        });
      } catch (gatewayError) {
        await releaseReservedStock(createdOrder._id);
        await Order.findByIdAndUpdate(createdOrder._id, {
          paymentStatus: "failed",
          orderStatus: "cancelled"
        });
        if (createdOrder.couponCode) {
          await Discount.updateOne(
            { code: createdOrder.couponCode, usedCount: { $gt: 0 } },
            { $inc: { usedCount: -1 } }
          );
        }
        throw gatewayError;
      }
    }

    await sendEmail({
      to: customer.email,
      subject: `Order received - ${createdOrder.orderNumber}`,
      htmlContent: `<h2>Thank you for shopping with Lakhnavi Libaas</h2><p>Your order ${createdOrder.orderNumber} has been received.</p><p>Total: ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¹${createdOrder.total}</p>`
    }).catch(err => console.error("Order email failed:", err.message));

    return res.status(201).json({
      message: "Order placed",
      orderId: createdOrder._id,
      orderNumber: createdOrder.orderNumber,
      subtotal: createdOrder.subtotal,
      shipping: createdOrder.shipping,
      discount: createdOrder.discount,
      total: createdOrder.total
    });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    next(error);
  }
});

// Verify Razorpay payment. Repeated verification does not change stock.
router.post("/verify-payment", async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Payment verification details missing" });
    }

    if (!verifyPayment({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature
    })) {
      return res.status(400).json({ message: "Payment signature verification failed" });
    }

    const session = await mongoose.startSession();
    let order;
    let paymentJustConfirmed = false;

    try {
      await session.withTransaction(async () => {
        order = await Order.findOne({ razorpayOrderId: razorpay_order_id }).session(session);

        if (!order) {
          throw Object.assign(new Error("Order not found"), { status: 404 });
        }

        if (order.paymentStatus === "paid") {
          if (order.razorpayPaymentId !== razorpay_payment_id) {
            throw Object.assign(new Error("Order is already paid with another payment"), { status: 409 });
          }
          return;
        }

        if (order.orderStatus === "cancelled") {
          throw Object.assign(new Error("This order has been cancelled"), { status: 409 });
        }

        order.paymentStatus = "paid";
        order.orderStatus = "confirmed";
        paymentJustConfirmed = true;
        order.razorpayPaymentId = razorpay_payment_id;
        await order.save({ session });
      });
    } finally {
      await session.endSession();
    }

    if (paymentJustConfirmed) {
      await sendEmail({
        to: order.customer.email,
        subject: `Payment confirmed - ${order.orderNumber}`,
        htmlContent: `<h2>Payment received</h2><p>Your payment for order ${order.orderNumber} is confirmed.</p>`
      }).catch(err => console.error("Payment email failed:", err.message));
    }

    return res.json({
      message: "Payment verified",
      orderId: order._id,
      orderNumber: order.orderNumber
    });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    next(error);
  }
});

// Customer order history.
router.post("/track", async (req, res, next) => {
  try {
    const { orderNumber, email, phone } = req.body;

    if (!orderNumber || (!email && !phone)) {
      return res.status(400).json({
        message: "Order number and registered email or mobile number are required."
      });
    }

    const order = await Order.findOne({
      orderNumber: String(orderNumber).trim().toUpperCase()
    }).select("orderNumber customer orderStatus shipment shipmentHistory createdAt");

    if (!order) {
      return res.status(404).json({ message: "Order not found. Please check your details." });
    }

    const emailMatches = email &&
      String(email).trim().toLowerCase() ===
      String(order.customer?.email || "").trim().toLowerCase();

    const normalizePhone = (value) => String(value || "").replace(/\D/g, "");
    const phoneMatches = phone &&
      normalizePhone(phone) === normalizePhone(order.customer?.phone);

    if (!emailMatches && !phoneMatches) {
      return res.status(404).json({
        message: "Order not found. Please check your details."
      });
    }

    return res.json({
      order: {
        orderNumber: order.orderNumber,
        orderStatus: order.orderStatus,
        shipmentHistory: (order.shipmentHistory || []).map((entry) => ({
          status: entry.status,
          description: entry.description,
          createdAt: entry.createdAt
        })),
        createdAt: order.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
});
router.get("/my-orders", protect, async (req, res, next) => {
  try {
    const orders = await Order.find({
      $or: [
        { user: req.user._id },
        { "customer.email": req.user.email }
      ]
    }).sort({ createdAt: -1 });

    res.json({ orders });
  } catch (error) {
    next(error);
  }
});

// Customer can view only their own order.
router.get("/:id", protect, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid order ID." });
    }

    const order = await Order.findOne({
      _id: req.params.id,
      $or: [
        { user: req.user._id },
        { "customer.email": req.user.email }
      ]
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found." });
    }

    res.json({ order });
  } catch (error) {
    next(error);
  }
});
// Admin order list.
router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 200));
    const filter = {};

    if (req.query.orderStatus) filter.orderStatus = req.query.orderStatus;
    if (req.query.paymentStatus) filter.paymentStatus = req.query.paymentStatus;

    if (req.query.search) {
      const search = String(req.query.search).trim().slice(0, 100);
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { orderNumber: new RegExp(safe, "i") },
        { "customer.name": new RegExp(safe, "i") },
        { "customer.email": new RegExp(safe, "i") },
        { "customer.phone": new RegExp(safe, "i") }
      ];
    }

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Order.countDocuments(filter)
    ]);

    res.json({ orders, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    next(error);
  }
});

// Admin-only order status update.
router.patch("/:id/status", protect, adminOnly, async (req, res, next) => {
  const allowed = [
    "placed", "confirmed", "processing", "shipped",
    "delivered", "cancelled", "returned"
  ];

  if (!allowed.includes(req.body.orderStatus)) {
    return res.status(400).json({ message: "Invalid order status" });
  }

  const session = await mongoose.startSession();

  try {
    let order;

    await session.withTransaction(async () => {
      order = await Order.findById(req.params.id).session(session);

      if (!order) {
        throw Object.assign(new Error("Order not found"), { status: 404 });
      }

      const nextStatus = req.body.orderStatus;

      if (order.orderStatus === "cancelled" && nextStatus !== "cancelled") {
        throw Object.assign(new Error("Cancelled orders cannot be reopened"), { status: 409 });
      }

      if (nextStatus === "cancelled" && order.paymentStatus === "paid") {
        throw Object.assign(
          new Error("Paid order cancellation requires refund processing first"),
          { status: 409 }
        );
      }

      if (nextStatus === "cancelled" && order.stockDeducted) {
        for (const item of order.items) {
          if (!item.product) continue;
          await Product.updateOne(
            { _id: item.product },
            { $inc: { stock: item.quantity } },
            { session }
          );
        }
        order.stockDeducted = false;
      }

      order.orderStatus = nextStatus;

      const statusDescriptions = {
        placed: "Your order has been placed.",
        confirmed: "Your order has been confirmed.",
        processing: "Your order is being prepared.",
        shipped: "Your order has been shipped.",
        delivered: "Your order has been delivered.",
        cancelled: "Your order has been cancelled.",
        returned: "Your order has been marked as returned."
      };

      order.shipmentHistory.push({
        status: nextStatus,
        description: statusDescriptions[nextStatus],
        createdBy: req.user._id,
        createdAt: new Date()
      });

      await order.save({ session });
    });

    res.json({ order });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    next(error);
  } finally {
    await session.endSession();
  }
});


// Razorpay webhook: signature is verified against the exact raw request body.
router.post("/webhook", async (req, res, next) => {
  try {
    const signature = req.headers["x-razorpay-signature"];
    if (!verifyWebhookSignature(req.rawBody, signature)) {
      return res.status(400).json({ message: "Invalid webhook signature" });
    }

    const event = req.body?.event;
    const entity = req.body?.payload?.payment?.entity;
    const refundEntity = req.body?.payload?.refund?.entity;

    if (event === "payment.captured" && entity?.order_id) {
      const order = await Order.findOne({ razorpayOrderId: entity.order_id });
      if (order && order.paymentStatus !== "paid" && order.orderStatus !== "cancelled") {
        order.paymentStatus = "paid";
        order.orderStatus = "confirmed";
        order.razorpayPaymentId = entity.id;
        await order.save();
        await sendEmail({
          to: order.customer.email,
          subject: `Payment confirmed - ${order.orderNumber}`,
          htmlContent: `<h2>Payment received</h2><p>Your payment for order ${order.orderNumber} is confirmed.</p>`
        }).catch(err => console.error("Payment email failed:", err.message));
      }
    } else if (event === "payment.failed" && entity?.order_id) {
      await Order.updateOne(
        { razorpayOrderId: entity.order_id, paymentStatus: "pending" },
        { $set: { paymentStatus: "failed" } }
      );
    } else if ((event === "refund.processed" || event === "refund.failed") && refundEntity?.id) {
      const order = await Order.findOne({
        "refund.transactions.razorpayRefundId": refundEntity.id
      });
      if (order) {
        const transaction = order.refund.transactions.find(
          item => item.razorpayRefundId === refundEntity.id
        );
        if (transaction) {
          transaction.status = event === "refund.processed" ? "completed" : "failed";
          if (event === "refund.failed") {
            order.refund.amount = Math.max(0, Number(order.refund.amount || 0) - Number(transaction.amount || 0));
          }
          const completedAmount = order.refund.transactions
            .filter(item => item.status === "completed")
            .reduce((sum, item) => sum + Number(item.amount || 0), 0);
          order.refund.status = event === "refund.processed" ? "completed" : "failed";
          order.refund.completedAt = event === "refund.processed" ? new Date() : null;
          order.refund.transactionReference = refundEntity.id;
          if (completedAmount >= Number(order.total || 0)) {
            order.paymentStatus = "refunded";
          }
          await order.save();
        }
      }
    }

    return res.json({ received: true });
  } catch (error) {
    next(error);
  }
});

// Admin-only Razorpay refund. Amount is in rupees; gateway receives paise.
router.post("/:id/refund", protect, adminOnly, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid order ID" });
    }
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.paymentMethod !== "razorpay" || order.paymentStatus !== "paid" || !order.razorpayPaymentId) {
      return res.status(409).json({ message: "Only paid Razorpay orders can be refunded" });
    }

    const amount = Number(req.body.amount);
    const alreadyCommitted = Number(order.refund?.amount || 0);
    if (!Number.isFinite(amount) || amount <= 0 || amount > Number(order.total) - alreadyCommitted + 0.001) {
      return res.status(400).json({ message: "Enter a valid refund amount within the remaining refundable balance" });
    }

    const gatewayRefund = await createRefund(
      order.razorpayPaymentId,
      Math.round(amount * 100),
      { orderNumber: order.orderNumber, adminNote: String(req.body.note || "").slice(0, 250) }
    );

    order.refund.transactions.push({
      razorpayRefundId: gatewayRefund.id,
      amount,
      status: gatewayRefund.status === "processed" ? "completed" : "processing",
      createdAt: new Date()
    });
    order.refund.amount = alreadyCommitted + amount;
    order.refund.status = gatewayRefund.status === "processed" ? "completed" : "processing";
    order.refund.method = "razorpay";
    order.refund.transactionReference = gatewayRefund.id;
    order.refund.note = String(req.body.note || "").slice(0, 500);
    if (gatewayRefund.status === "processed" && order.refund.amount >= Number(order.total)) {
      order.paymentStatus = "refunded";
    }
    await order.save();

    return res.json({
      message: "Refund submitted to Razorpay",
      refund: {
        id: gatewayRefund.id,
        amount,
        status: gatewayRefund.status,
        paymentStatus: order.paymentStatus
      },
      order
    });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ message: error.error?.description || error.message });
    next(error);
  }
});
module.exports = router;


