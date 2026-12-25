const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true
  },
  customerName: { type: String, required: true, trim: true },
  customerEmail: { type: String, required: true, lowercase: true, trim: true },
  category: {
    type: String,
    enum: ["Order issue", "Payment issue", "Delivery issue", "Return or exchange", "Product query", "Account issue", "Other"],
    default: "Other"
  },
  subject: { type: String, required: true, trim: true, maxlength: 150 },
  orderId: { type: String, trim: true, default: "" },
  message: { type: String, required: true, trim: true, maxlength: 5000 },
  status: {
    type: String,
    enum: ["Open", "In Progress", "Resolved", "Closed"],
    default: "Open",
    index: true
  },
  replies: [{
    sender: { type: String, enum: ["customer", "admin"], required: true },
    senderName: { type: String, required: true },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

ticketSchema.index({ customer: 1, createdAt: -1 });

module.exports = mongoose.model("SupportTicket", ticketSchema);
