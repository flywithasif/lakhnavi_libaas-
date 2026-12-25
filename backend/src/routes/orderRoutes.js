const router = require("express").Router();
const crypto = require("crypto");
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const ShippingSettings = require("../models/ShippingSettings");
const { protect, adminOnly } = require("../middleware/auth");
const { createGatewayOrder, verifyPayment } = require("../services/razorpayService");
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
        const total = subtotal + shipping;
        const orderNumber = `LL-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

        const [order] = await Order.create([{
          orderNumber,
          customer,
          shippingAddress,
          items: verifiedItems,
          subtotal,
          shipping,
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
          razorpayOrderId: gatewayOrder.id,
          keyId: process.env.RAZORPAY_KEY_ID
        });
      } catch (gatewayError) {
        await releaseReservedStock(createdOrder._id);
        await Order.findByIdAndUpdate(createdOrder._id, {
          paymentStatus: "failed",
          orderStatus: "cancelled"
        });
        throw gatewayError;
      }
    }

    await sendEmail({
      to: customer.email,
      subject: `Order received - ${createdOrder.orderNumber}`,
      htmlContent: `<h2>Thank you for shopping with Lakhnavi Libaas</h2><p>Your order ${createdOrder.orderNumber} has been received.</p><p>Total: Ã¢â€šÂ¹${createdOrder.total}</p>`
    }).catch(err => console.error("Order email failed:", err.message));

    return res.status(201).json({
      message: "Order placed",
      orderId: createdOrder._id,
      orderNumber: createdOrder.orderNumber,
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
        order.razorpayPaymentId = razorpay_payment_id;
        await order.save({ session });
      });
    } finally {
      await session.endSession();
    }

    if (order.paymentStatus === "paid") {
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

module.exports = router;

