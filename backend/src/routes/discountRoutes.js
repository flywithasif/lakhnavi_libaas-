const router = require("express").Router();
const Discount = require("../models/Discount");
const { protect, adminOnly } = require("../middleware/auth");

function calculate(discount, subtotal) {
  if (discount.type === "percentage") {
    const amount = subtotal * discount.value / 100;
    return Math.min(Math.round(amount), discount.maxDiscount > 0 ? discount.maxDiscount : amount, subtotal);
  }
  return Math.min(discount.value, subtotal);
}

function validate(discount, subtotal) {
  const now = new Date();
  if (!discount || !discount.isActive) return "Coupon is not active.";
  if (discount.startsAt && now < discount.startsAt) return "Coupon is not active yet.";
  if (discount.expiresAt && now > discount.expiresAt) return "Coupon has expired.";
  if (discount.usageLimit > 0 && discount.usedCount >= discount.usageLimit) return "Coupon usage limit reached.";
  if (subtotal < discount.minOrder) return `Minimum order value is ₹${discount.minOrder}.`;
  if (discount.type === "percentage" && discount.value > 100) return "Invalid discount configuration.";
  return "";
}

router.post("/validate", async (req, res, next) => {
  try {
    const code = String(req.body.code || "").trim().toUpperCase();
    const subtotal = Number(req.body.subtotal);
    if (!code || !Number.isFinite(subtotal) || subtotal < 0)
      return res.status(400).json({ message: "Enter a valid coupon and cart amount." });

    const discount = await Discount.findOne({ code }).lean();
    const error = validate(discount, subtotal);
    if (error) return res.status(400).json({ message: error });

    res.json({
      valid: true,
      code: discount.code,
      title: discount.title,
      discount: calculate(discount, subtotal),
      message: "Coupon applied successfully."
    });
  } catch (error) { next(error); }
});

router.get("/", protect, adminOnly, async (req, res, next) => {
  try {
    const rows = await Discount.find().sort({ createdAt: -1 }).lean();
    const now = new Date();
    res.json({
      discounts: rows.map(d => ({
        ...d,
        status: !d.isActive ? "Inactive" :
          d.startsAt > now ? "Scheduled" :
          d.expiresAt && d.expiresAt < now ? "Expired" :
          d.usageLimit > 0 && d.usedCount >= d.usageLimit ? "Limit reached" : "Active"
      }))
    });
  } catch (error) { next(error); }
});

router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const body = req.body || {};
    const code = String(body.code || "").trim().toUpperCase();
    const title = String(body.title || "").trim();
    const type = body.type;
    const value = Number(body.value);
    if (!/^[A-Z0-9_-]{3,30}$/.test(code) || !title ||
        !["percentage", "fixed"].includes(type) || !Number.isFinite(value) ||
        value <= 0 || (type === "percentage" && value > 100))
      return res.status(400).json({ message: "Please enter valid coupon details." });

    const discount = await Discount.create({
      code, title, description: body.description || "", type, value,
      minOrder: Math.max(0, Number(body.minOrder) || 0),
      maxDiscount: Math.max(0, Number(body.maxDiscount) || 0),
      usageLimit: Math.max(0, Number(body.usageLimit) || 0),
      startsAt: body.startsAt || new Date(),
      expiresAt: body.expiresAt || null,
      isActive: body.isActive !== false
    });
    res.status(201).json({ message: "Discount created.", discount });
  } catch (error) { next(error); }
});

router.patch("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const body = { ...req.body };
    if (body.code) body.code = String(body.code).trim().toUpperCase();
    delete body.usedCount;
    const discount = await Discount.findByIdAndUpdate(req.params.id, body, {
      new: true, runValidators: true
    });
    if (!discount) return res.status(404).json({ message: "Discount not found." });
    res.json({ message: "Discount updated.", discount });
  } catch (error) { next(error); }
});

router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const discount = await Discount.findByIdAndDelete(req.params.id);
    if (!discount) return res.status(404).json({ message: "Discount not found." });
    res.json({ message: "Discount deleted." });
  } catch (error) { next(error); }
});

module.exports = router;
