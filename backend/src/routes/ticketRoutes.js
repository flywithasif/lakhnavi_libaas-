const router = require("express").Router();
const SupportTicket = require("../models/SupportTicket");
const { protect, adminOnly } = require("../middleware/auth");

const categories = [
  "Order issue", "Payment issue", "Delivery issue",
  "Return or exchange", "Product query", "Account issue", "Other"
];
const statuses = ["Open", "In Progress", "Resolved", "Closed"];

// Customer: create a ticket
router.post("/", protect, async (req, res, next) => {
  try {
    const { category, subject, orderId, message } = req.body || {};

    if (req.user.role !== "customer") {
      return res.status(403).json({ message: "Customer account required." });
    }
    if (!categories.includes(category) ||
        typeof subject !== "string" || !subject.trim() ||
        typeof message !== "string" || message.trim().length < 10) {
      return res.status(400).json({ message: "Please provide a valid category, subject and description (at least 10 characters)." });
    }

    const ticket = await SupportTicket.create({
      customer: req.user._id,
      customerName: req.user.name,
      customerEmail: req.user.email,
      category,
      subject: subject.trim(),
      orderId: typeof orderId === "string" ? orderId.trim().slice(0, 100) : "",
      message: message.trim()
    });

    res.status(201).json({ message: "Support ticket created.", ticket });
  } catch (error) { next(error); }
});

// Customer: list own tickets
router.get("/my", protect, async (req, res, next) => {
  try {
    if (req.user.role !== "customer") {
      return res.status(403).json({ message: "Customer account required." });
    }
    const tickets = await SupportTicket.find({ customer: req.user._id })
      .sort({ createdAt: -1 }).lean();
    res.json({ tickets });
  } catch (error) { next(error); }
});

// Admin: list all tickets
router.get("/admin/all", protect, adminOnly, async (req, res, next) => {
  try {
    const status = String(req.query.status || "all");
    const search = String(req.query.search || "").trim().slice(0, 100);
    const filter = {};

    if (status !== "all") {
      if (!statuses.includes(status)) {
        return res.status(400).json({ message: "Invalid ticket status." });
      }
      filter.status = status;
    }
    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(safe, "i");
      filter.$or = [
        { subject: rx }, { customerName: rx },
        { customerEmail: rx }, { orderId: rx }
      ];
    }

    const tickets = await SupportTicket.find(filter)
      .sort({ createdAt: -1 }).limit(200).lean();
    res.json({ tickets });
  } catch (error) { next(error); }
});

// Admin: reply to a ticket
router.post("/:id/replies", protect, adminOnly, async (req, res, next) => {
  try {
    const message = req.body?.message;
    if (typeof message !== "string" || message.trim().length < 1) {
      return res.status(400).json({ message: "Reply message is required." });
    }
    const ticket = await SupportTicket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found." });

    ticket.replies.push({
      sender: "admin",
      senderName: req.user.name || "Support Team",
      message: message.trim()
    });
    if (ticket.status === "Open") ticket.status = "In Progress";
    await ticket.save();

    res.json({ message: "Reply sent.", ticket });
  } catch (error) { next(error); }
});

// Admin: update ticket status
router.patch("/:id/status", protect, adminOnly, async (req, res, next) => {
  try {
    const { status } = req.body || {};
    if (!statuses.includes(status)) {
      return res.status(400).json({ message: "Invalid ticket status." });
    }
    const ticket = await SupportTicket.findByIdAndUpdate(
      req.params.id,
      { $set: { status } },
      { new: true, runValidators: true }
    );
    if (!ticket) return res.status(404).json({ message: "Ticket not found." });
    res.json({ message: "Ticket status updated.", ticket });
  } catch (error) { next(error); }
});

// Customer: read one own ticket
router.get("/:id", protect, async (req, res, next) => {
  try {
    const ticket = await SupportTicket.findOne({
      _id: req.params.id,
      customer: req.user._id
    });
    if (!ticket) return res.status(404).json({ message: "Ticket not found." });
    res.json({ ticket });
  } catch (error) { next(error); }
});

module.exports = router;
