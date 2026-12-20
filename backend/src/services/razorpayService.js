const Razorpay = require("razorpay");
const crypto = require("crypto");

function getRazorpay() {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new Error("Razorpay is not configured");
  }
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
  });
}

async function createGatewayOrder(amount, receipt) {
  return getRazorpay().orders.create({
    amount: Math.round(amount * 100),
    currency: "INR",
    receipt
  });
}

function verifyPayment({ orderId, paymentId, signature }) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) throw new Error("Razorpay is not configured");

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const a = Buffer.from(expected);
  const b = Buffer.from(signature || "");

  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = { createGatewayOrder, verifyPayment };
