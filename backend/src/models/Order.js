const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  text: { type: String, required: true, trim: true, maxlength: 2000 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
  createdAt: { type: Date, default: Date.now }
}, { _id: true });

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  customer: {
    name: String,
    email: String,
    phone: String
  },
  shippingAddress: {
    address: String,
    city: String,
    state: String,
    pincode: String,
    country: { type: String, default: "India" }
  },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    image: String,
    size: String,
    quantity: { type: Number, min: 1 },
    price: { type: Number, min: 0 }
  }],
  subtotal: { type: Number, required: true },
  shipping: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  couponCode: { type: String, default: "" },
  total: { type: Number, required: true },
  paymentMethod: { type: String, enum: ["razorpay", "cod"], required: true },
  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed", "refunded"],
    default: "pending"
  },
  orderStatus: {
    type: String,
    enum: ["placed", "confirmed", "processing", "shipped", "delivered", "cancelled", "returned"],
    default: "placed"
  },
  razorpayOrderId: String,
  razorpayPaymentId: String,

  shipment: {
    courier: { type: String, default: "" },
    awb: { type: String, default: "" },
    trackingUrl: { type: String, default: "" },
    shippingCost: { type: Number, default: 0, min: 0 },
    status: {
      type: String,
      enum: ["pending", "ready_to_ship", "shipped", "in_transit", "out_for_delivery", "delivered", "failed_delivery", "rto", "returned"],
      default: "pending"
    },
    estimatedDelivery: { type: Date, default: null },
    dispatchedAt: { type: Date, default: null },
    deliveredAt: { type: Date, default: null },
    deliveryRecipient: { type: String, default: "" },
    deliveryReference: { type: String, default: "" },
    notes: { type: String, default: "" }
  },
  shipmentHistory: [{
    status: { type: String, required: true },
    description: { type: String, default: "" },
    internalNote: { type: String, default: "" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    createdAt: { type: Date, default: Date.now }
  }],
  cancellation: {
    reason: { type: String, default: "" },
    requestedAt: { type: Date, default: null }
  },
  returnRequest: {
    reason: { type: String, default: "" },
    status: { type: String, enum: ["none", "requested", "approved", "rejected", "received"], default: "none" },
    requestedAt: { type: Date, default: null },
    adminNote: { type: String, default: "" }
  },
  refund: {
    status: { type: String, enum: ["none", "requested", "processing", "completed", "failed"], default: "none" },
    amount: { type: Number, default: 0, min: 0 },
    method: { type: String, default: "" },
    transactionReference: { type: String, default: "" },
    note: { type: String, default: "" },
    completedAt: { type: Date, default: null },
    transactions: [{
      razorpayRefundId: { type: String, required: true },
      amount: { type: Number, required: true, min: 0 },
      status: { type: String, enum: ["processing", "completed", "failed"], default: "processing" },
      createdAt: { type: Date, default: Date.now }
    }]
  },  // True means stock is currently deducted/reserved for this order.
  stockDeducted: { type: Boolean, default: false }
}, { timestamps: true });

orderSchema.index({ "customer.email": 1, createdAt: -1 });
orderSchema.index({ orderStatus: 1, paymentStatus: 1, createdAt: -1 });

module.exports = mongoose.model("Order", orderSchema);



