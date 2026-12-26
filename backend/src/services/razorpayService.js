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
    amount: Math.round(Number(amount) * 100),
    currency: "INR",
    receipt: String(receipt).slice(0, 40)
  });
}

function verifyPayment({ orderId, paymentId, signature }) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret || !orderId || !paymentId || !signature) return false;
  const expected = crypto.createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(String(signature), "hex");
  return a.length === b.length && a.length > 0 && crypto.timingSafeEqual(a, b);
}

function verifyWebhookSignature(rawBody, signature) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) throw new Error("Razorpay webhook is not configured");
  if (!rawBody || !signature) return false;
  const expected = crypto.createHmac("sha256", secret)
    .update(rawBody).digest("hex");
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(String(signature), "hex");
  return a.length === b.length && a.length > 0 && crypto.timingSafeEqual(a, b);
}

async function createRefund(paymentId, amountPaise, notes = {}) {
  if (!paymentId) throw new Error("Razorpay payment ID is missing");
  const amount = Math.round(Number(amountPaise));
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error("Refund amount must be greater than zero");
  }
  return getRazorpay().payments.refund(paymentId, {
    amount,
    notes: Object.fromEntries(
      Object.entries(notes).slice(0, 15).map(([key, value]) => [
        String(key).slice(0, 256), String(value).slice(0, 256)
      ])
    )
  });
}

module.exports = {
  createGatewayOrder,
  verifyPayment,
  verifyWebhookSignature,
  createRefund
};
