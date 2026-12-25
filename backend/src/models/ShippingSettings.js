const mongoose = require("mongoose");

const shippingSettingsSchema = new mongoose.Schema({
  key: { type: String, default: "default", unique: true },
  freeShippingThreshold: { type: Number, default: 1999, min: 0 },
  flatRate: { type: Number, default: 99, min: 0 },
  minDeliveryDays: { type: Number, default: 3, min: 0 },
  maxDeliveryDays: { type: Number, default: 7, min: 0 },
  enabled: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("ShippingSettings", shippingSettingsSchema);
