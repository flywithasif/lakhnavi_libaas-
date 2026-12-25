const router = require("express").Router();
const mongoose = require("mongoose");
const Order = require("../models/Order");
const ShippingSettings = require("../models/ShippingSettings");
const { protect, adminOnly } = require("../middleware/auth");

const statuses = [
  "pending", "ready_to_ship", "shipped", "in_transit",
  "out_for_delivery", "delivered", "failed_delivery", "rto", "returned"
];

const publicStatus = (order) => {
  const s = order.shipment || {};
  return {
    orderNumber: order.orderNumber,
    createdAt: order.createdAt,
    orderStatus: order.orderStatus,
    paymentStatus: order.paymentStatus,
    paymentMethod: order.paymentMethod,
    total: order.total,
    items: order.items,
    shippingAddress: order.shippingAddress,
    shipment: s,
    shipmentHistory: (order.shipmentHistory || []).map(x => ({
      status: x.status,
      description: x.description,
      createdAt: x.createdAt
    })),
    returnRequest: order.returnRequest,
    refund: order.refund
  };
};

async function getSettings() {
  let settings = await ShippingSettings.findOne({ key: "default" });
  if (!settings) settings = await ShippingSettings.create({ key: "default" });
  return settings;
}

// Customer tracking: order number + matching email or phone required.
router.post("/track", async (req, res, next) => {
  try {
    const orderNumber = String(req.body.orderNumber || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const phone = String(req.body.phone || "").replace(/\D/g, "");

    if (!orderNumber || (!email && !phone)) {
      return res.status(400).json({ message: "Enter order number and the email or phone used at checkout." });
    }

    const order = await Order.findOne({
      orderNumber,
      $or: [
        ...(email ? [{ "customer.email": email }] : []),
        ...(phone ? [{ "customer.phone": { $regex: phone + "$" } }] : [])
      ]
    });

    if (!order) return res.status(404).json({ message: "Order not found. Check the details and try again." });
    res.json({ order: publicStatus(order) });
  } catch (error) { next(error); }
});

// Customer can request a return for their own delivered order.
router.post("/return/:id", protect, async (req, res, next) => {
  try {
    const reason = String(req.body.reason || "").trim().slice(0, 1000);
    if (!reason) return res.status(400).json({ message: "Return reason is required." });

    const order = await Order.findOne({ _id: req.params.id, "customer.email": req.user.email });
    if (!order) return res.status(404).json({ message: "Order not found." });
    if (order.orderStatus !== "delivered") {
      return res.status(409).json({ message: "Return can be requested after delivery." });
    }
    if (order.returnRequest?.status !== "none") {
      return res.status(409).json({ message: "A return request already exists." });
    }

    order.returnRequest = { reason, status: "requested", requestedAt: new Date(), adminNote: "" };
    order.shipmentHistory.push({
      status: "return_requested",
      description: "Your return request has been submitted."
    });
    await order.save();
    res.json({ message: "Return request submitted.", order: publicStatus(order) });
  } catch (error) { next(error); }
});

// Admin shipping dashboard.
router.get("/dashboard", protect, adminOnly, async (req, res, next) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }).limit(500);
    const stats = {
      total: orders.length,
      pending: orders.filter(o => ["pending", "ready_to_ship"].includes(o.shipment?.status || "pending")).length,
      inTransit: orders.filter(o => ["shipped", "in_transit", "out_for_delivery"].includes(o.shipment?.status)).length,
      delivered: orders.filter(o => o.shipment?.status === "delivered").length
    };
    res.json({ orders, stats });
  } catch (error) { next(error); }
});

router.get("/settings", protect, adminOnly, async (req, res, next) => {
  try { res.json({ settings: await getSettings() }); }
  catch (error) { next(error); }
});

router.put("/settings", protect, adminOnly, async (req, res, next) => {
  try {
    const body = req.body || {};
    const values = {
      freeShippingThreshold: Number(body.freeShippingThreshold),
      flatRate: Number(body.flatRate),
      minDeliveryDays: Number(body.minDeliveryDays),
      maxDeliveryDays: Number(body.maxDeliveryDays),
      enabled: Boolean(body.enabled)
    };
    if (Object.entries(values).some(([k, v]) => k !== "enabled" && (!Number.isFinite(v) || v < 0))) {
      return res.status(400).json({ message: "Shipping settings must be valid non-negative numbers." });
    }
    if (values.maxDeliveryDays < values.minDeliveryDays) {
      return res.status(400).json({ message: "Maximum delivery days cannot be less than minimum delivery days." });
    }
    const settings = await ShippingSettings.findOneAndUpdate(
      { key: "default" }, { $set: values },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json({ settings });
  } catch (error) { next(error); }
});

// Admin edits manual courier details, shipment history and return/refund records.
router.patch("/orders/:id", protect, adminOnly, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid order ID." });
    }
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found." });

    const body = req.body || {};
    const shipment = body.shipment && typeof body.shipment === "object" ? body.shipment : body;
    const allowedShipment = [
      "courier", "awb", "trackingUrl", "shippingCost", "status",
      "estimatedDelivery", "dispatchedAt", "deliveredAt",
      "deliveryRecipient", "deliveryReference", "notes"
    ];

    for (const key of allowedShipment) {
      if (shipment[key] !== undefined) {
        if (key === "shippingCost") {
          const n = Number(shipment[key]);
          if (!Number.isFinite(n) || n < 0) return res.status(400).json({ message: "Invalid shipping cost." });
          order.shipment[key] = n;
        } else if (["estimatedDelivery", "dispatchedAt", "deliveredAt"].includes(key)) {
          order.shipment[key] = shipment[key] ? new Date(shipment[key]) : null;
        } else {
          order.shipment[key] = String(shipment[key]).trim().slice(0, 2000);
        }
      }
    }

    if (shipment.status !== undefined) {
      if (!statuses.includes(shipment.status)) return res.status(400).json({ message: "Invalid shipment status." });
      const status = shipment.status;
      const descriptions = {
        pending: "Order is awaiting dispatch.",
        ready_to_ship: "Your order is packed and ready to ship.",
        shipped: "Your order has been dispatched.",
        in_transit: "Your parcel is in transit.",
        out_for_delivery: "Your parcel is out for delivery.",
        delivered: "Your parcel has been delivered.",
        failed_delivery: "Delivery attempt was unsuccessful.",
        rto: "Parcel is being returned to sender.",
        returned: "Parcel has been returned."
      };
      const last = order.shipmentHistory?.[order.shipmentHistory.length - 1];
      if (!last || last.status !== status || last.description !== (body.description || descriptions[status])) {
        order.shipmentHistory.push({
          status,
          description: String(body.description || descriptions[status]).slice(0, 500),
          internalNote: String(body.internalNote || "").slice(0, 2000),
          createdBy: req.user._id
        });
      }
      if (status === "shipped" && !order.shipment.dispatchedAt) order.shipment.dispatchedAt = new Date();
      if (status === "delivered") {
        order.shipment.deliveredAt = new Date();
        order.orderStatus = "delivered";
      } else if (["shipped", "in_transit", "out_for_delivery"].includes(status)) {
        order.orderStatus = "shipped";
      } else if (status === "returned") {
        order.orderStatus = "returned";
      }
    }

    if (body.returnStatus !== undefined) {
      const valid = ["none", "requested", "approved", "rejected", "received"];
      if (!valid.includes(body.returnStatus)) return res.status(400).json({ message: "Invalid return status." });
      order.returnRequest.status = body.returnStatus;
      if (body.returnNote !== undefined) order.returnRequest.adminNote = String(body.returnNote).slice(0, 1000);
      order.shipmentHistory.push({
        status: "return_" + body.returnStatus,
        description: "Return request: " + body.returnStatus,
        internalNote: String(body.returnNote || "").slice(0, 1000),
        createdBy: req.user._id
      });
    }

    if (body.refund !== undefined) {
      const r = body.refund || {};
      const valid = ["none", "requested", "processing", "completed", "failed"];
      if (r.status !== undefined && !valid.includes(r.status)) return res.status(400).json({ message: "Invalid refund status." });
      if (r.amount !== undefined && (!Number.isFinite(Number(r.amount)) || Number(r.amount) < 0 || Number(r.amount) > order.total)) {
        return res.status(400).json({ message: "Invalid refund amount." });
      }
      if (r.status !== undefined) order.refund.status = r.status;
      if (r.amount !== undefined) order.refund.amount = Number(r.amount);
      if (r.method !== undefined) order.refund.method = String(r.method).slice(0, 100);
      if (r.transactionReference !== undefined) order.refund.transactionReference = String(r.transactionReference).slice(0, 200);
      if (r.note !== undefined) order.refund.note = String(r.note).slice(0, 1000);

      // Mark payment refunded only after admin records confirmed completion and reference.
      if (r.status === "completed") {
        if (!order.refund.transactionReference) return res.status(400).json({ message: "Enter the confirmed refund transaction reference before completing." });
        if (order.paymentMethod === "razorpay" && !order.razorpayPaymentId) {
          return res.status(409).json({ message: "Verified Razorpay payment ID is missing." });
        }
        order.refund.completedAt = new Date();
        if (order.paymentStatus === "paid" && Number(order.refund.amount) >= Number(order.total)) {
          order.paymentStatus = "refunded";
        }
      }
      order.shipmentHistory.push({
        status: "refund_" + (r.status || order.refund.status),
        description: "Refund status: " + (r.status || order.refund.status),
        internalNote: String(r.note || "").slice(0, 1000),
        createdBy: req.user._id
      });
    }

    if (body.cancellationReason !== undefined) {
      order.cancellation.reason = String(body.cancellationReason).slice(0, 1000);
    }

    await order.save();
    res.json({ message: "Order shipping details updated.", order });
  } catch (error) { next(error); }
});

module.exports = router;
