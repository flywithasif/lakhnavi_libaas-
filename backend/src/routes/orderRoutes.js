const router = require("express").Router();
const crypto = require("crypto");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/auth");
const { createGatewayOrder, verifyPayment } = require("../services/razorpayService");
const { sendEmail } = require("../services/emailService");

router.post("/", async (req, res, next) => {
  try {
    const { customer, shippingAddress, items, paymentMethod } = req.body;

    if (!customer?.name || !customer?.email || !customer?.phone ||
        !shippingAddress?.address || !shippingAddress?.city ||
        !shippingAddress?.state || !shippingAddress?.pincode ||
        !Array.isArray(items) || !items.length ||
        !["cod", "razorpay"].includes(paymentMethod)) {
      return res.status(400).json({ message: "Please provide complete checkout details" });
    }

    let subtotal = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = await Product.findOne({ _id: item.productId, isActive: true });
      const qty = Number(item.quantity);

      if (!product || !Number.isInteger(qty) || qty < 1) {
        return res.status(400).json({ message: "Invalid product or quantity" });
      }
      if (product.stock < qty) {
        return res.status(409).json({ message: `Insufficient stock for ${product.name}` });
      }

      subtotal += product.price * qty;
      verifiedItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        size: String(item.size || ""),
        quantity: qty,
        price: product.price
      });
    }

    const shipping = subtotal >= 1999 ? 0 : 99;
    const total = subtotal + shipping;
    const orderNumber = `LL-${Date.now()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const order = await Order.create({
      orderNumber, customer, shippingAddress,
      items: verifiedItems, subtotal, shipping, total,
      paymentMethod,
      paymentStatus: paymentMethod === "cod" ? "pending" : "pending"
    });

    if (paymentMethod === "razorpay") {
      try {
        const gatewayOrder = await createGatewayOrder(total, orderNumber);
        order.razorpayOrderId = gatewayOrder.id;
        await order.save();

        return res.status(201).json({
          orderId: order._id,
          orderNumber,
          amount: gatewayOrder.amount,
          currency: gatewayOrder.currency,
          razorpayOrderId: gatewayOrder.id,
          keyId: process.env.RAZORPAY_KEY_ID
        });
      } catch (error) {
        await order.deleteOne();
        throw error;
      }
    }

    await sendEmail({
      to: customer.email,
      subject: `Order received - ${orderNumber}`,
      htmlContent: `<h2>Thank you for shopping with Lakhnavi Libaas</h2><p>Your order ${orderNumber} has been received.</p><p>Total: ₹${total}</p>`
    }).catch(err => console.error("Order email failed:", err.message));

    res.status(201).json({ message: "Order placed", orderId: order._id, orderNumber, total });
  } catch (e) { next(e); }
});

router.post("/verify-payment", async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Payment verification details missing" });
    }

    const order = await Order.findOne({ razorpayOrderId: razorpay_order_id });
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (!verifyPayment({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature
    })) {
      order.paymentStatus = "failed";
      await order.save();
      return res.status(400).json({ message: "Payment signature verification failed" });
    }

    order.paymentStatus = "paid";
    order.orderStatus = "confirmed";
    order.razorpayPaymentId = razorpay_payment_id;
    await order.save();

    await sendEmail({
      to: order.customer.email,
      subject: `Payment confirmed - ${order.orderNumber}`,
      htmlContent: `<h2>Payment received</h2><p>Your payment for order ${order.orderNumber} is confirmed.</p>`
    }).catch(err => console.error("Payment email failed:", err.message));

    res.json({ message: "Payment verified", orderId: order._id, orderNumber: order.orderNumber });
  } catch (e) { next(e); }
});

router.get("/my-orders", protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ "customer.email": req.user.email }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (e) { next(e); }
});

router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(200);
    res.json({ orders });
  } catch (e) { next(e); }
});

router.patch("/:id/status", protect, adminOnly, async (req, res, next) => {
  try {
    const allowed = ["confirmed", "processing", "shipped", "delivered", "cancelled", "returned"];
    if (!allowed.includes(req.body.orderStatus)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id, { orderStatus: req.body.orderStatus }, { new: true }
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ order });
  } catch (e) { next(e); }
});

module.exports = router;
