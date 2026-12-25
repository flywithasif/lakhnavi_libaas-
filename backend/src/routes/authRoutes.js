const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ message: "Name, valid email and password (8+ characters) required" });
    }

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: "Email already registered" });

    const user = await User.create({
      name, email, phone,
      password: await bcrypt.hash(password, 12)
    });

    res.status(201).json({
      message: "Account created",
      token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }),
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (e) { next(e); }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || "").trim().toLowerCase() }).select("+password");

    if (!user || !user.isActive || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }),
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (e) { next(e); }
});

// Admin login: customer accounts are never allowed through this endpoint.
router.post("/admin/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: "Server authentication is not configured" });
    }

    const user = await User.findOne({
      email: String(email).trim().toLowerCase(),
      role: "admin",
      isActive: true
    }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid admin email or password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (e) { next(e); }
});

router.get("/me", protect, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone || "",
      role: req.user.role
    }
  });
});

router.patch("/me", protect, async (req, res, next) => {
  try {
    const { name, phone } = req.body;

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ message: "Valid name is required" });
      }
      req.user.name = name.trim();
    }

    if (phone !== undefined) {
      if (typeof phone !== "string" || phone.trim().length > 20) {
        return res.status(400).json({ message: "Invalid phone number" });
      }
      req.user.phone = phone.trim();
    }

    await req.user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone || "",
        role: req.user.role
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/addresses", protect, async (req, res, next) => {
  try {
    res.json({ addresses: req.user.addresses || [] });
  } catch (e) { next(e); }
});

router.post("/addresses", protect, async (req, res, next) => {
  try {
    const { name, phone, address, city, state, pin, type } = req.body;
    if (![name, phone, address, city, state, pin].every(v => typeof v === "string" && v.trim())) {
      return res.status(400).json({ message: "All address fields are required" });
    }
    if (type && !["Home", "Work", "Other"].includes(type)) {
      return res.status(400).json({ message: "Invalid address type" });
    }

    const isDefault = !req.user.addresses.length || req.body.isDefault === true;
    if (isDefault) req.user.addresses.forEach(a => { a.isDefault = false; });

    req.user.addresses.push({
      name: name.trim(), phone: phone.trim(), address: address.trim(),
      city: city.trim(), state: state.trim(), pin: pin.trim(),
      type: type || "Home", isDefault
    });

    await req.user.save();
    res.status(201).json({ addresses: req.user.addresses });
  } catch (e) { next(e); }
});

router.patch("/addresses/:id", protect, async (req, res, next) => {
  try {
    const item = req.user.addresses.id(req.params.id);
    if (!item) return res.status(404).json({ message: "Address not found" });

    const fields = ["name", "phone", "address", "city", "state", "pin"];
    for (const key of fields) {
      if (req.body[key] !== undefined) {
        if (typeof req.body[key] !== "string" || !req.body[key].trim()) {
          return res.status(400).json({ message: `${key} is required` });
        }
        item[key] = req.body[key].trim();
      }
    }

    if (req.body.type !== undefined) {
      if (!["Home", "Work", "Other"].includes(req.body.type)) {
        return res.status(400).json({ message: "Invalid address type" });
      }
      item.type = req.body.type;
    }

    if (req.body.isDefault === true) {
      req.user.addresses.forEach(a => { a.isDefault = a._id.equals(item._id); });
    }

    await req.user.save();
    res.json({ addresses: req.user.addresses });
  } catch (e) { next(e); }
});

router.patch("/addresses/:id/default", protect, async (req, res, next) => {
  try {
    const item = req.user.addresses.id(req.params.id);
    if (!item) return res.status(404).json({ message: "Address not found" });

    req.user.addresses.forEach(a => { a.isDefault = a._id.equals(item._id); });
    await req.user.save();
    res.json({ addresses: req.user.addresses });
  } catch (e) { next(e); }
});

router.delete("/addresses/:id", protect, async (req, res, next) => {
  try {
    const item = req.user.addresses.id(req.params.id);
    if (!item) return res.status(404).json({ message: "Address not found" });

    const wasDefault = item.isDefault;
    req.user.addresses.pull(req.params.id);

    if (wasDefault && req.user.addresses.length) {
      req.user.addresses[0].isDefault = true;
    }

    await req.user.save();
    res.json({ addresses: req.user.addresses });
  } catch (e) { next(e); }
});
module.exports = router;
