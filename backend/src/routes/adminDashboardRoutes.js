const router = require("express").Router();
const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/dashboard", protect, adminOnly, async (req, res, next) => {
  try {
    const collectedFilter = {
      $or: [
        { paymentStatus: "paid" },
        { paymentMethod: "cod", orderStatus: "delivered" }
      ]
    };

    const [
      revenueResult,
      orderCount,
      customerCount,
      productCount,
      lowStockCount,
      monthlyRevenue,
      recentOrders
    ] = await Promise.all([
      Order.aggregate([
        { $match: collectedFilter },
        { $group: { _id: null, total: { $sum: "$total" } } }
      ]),
      Order.countDocuments(),
      User.countDocuments({ role: "customer", isActive: true }),
      Product.countDocuments({ isActive: true }),
      Product.countDocuments({ isActive: true, stock: { $lte: 5 } }),
      Order.aggregate([
        { $match: collectedFilter },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m", date: "$createdAt", timezone: "Asia/Kolkata" } },
            revenue: { $sum: "$total" }
          }
        },
        { $sort: { _id: 1 } }
      ]),
      Order.find()
        .sort({ createdAt: -1 })
        .limit(8)
        .select("orderNumber customer items total orderStatus paymentStatus createdAt")
        .lean()
    ]);

    res.json({
      stats: {
        totalRevenue: revenueResult[0]?.total || 0,
        totalOrders: orderCount,
        totalCustomers: customerCount,
        totalProducts: productCount,
        lowStockProducts: lowStockCount
      },
      monthlyRevenue: monthlyRevenue.map(item => ({
        month: item._id,
        revenue: item.revenue
      })),
      recentOrders: recentOrders.map(order => ({
        id: order._id,
        orderNumber: order.orderNumber,
        customer: order.customer?.name || "Guest",
        product: order.items?.[0]?.name || "—",
        amount: order.total || 0,
        status: order.orderStatus || "placed",
        date: order.createdAt
      }))
    });
  } catch (error) {
    next(error);
  }
});


// Analytics API — all figures are calculated from MongoDB records.
router.get("/analytics", protect, adminOnly, async (req, res, next) => {
  try {
    const allowedRanges = ["7d", "30d", "90d", "12m"];
    const range = allowedRanges.includes(req.query.range) ? req.query.range : "30d";
    const now = new Date();
    const start = new Date(now);

    if (range === "7d") start.setDate(start.getDate() - 6);
    else if (range === "30d") start.setDate(start.getDate() - 29);
    else if (range === "90d") start.setDate(start.getDate() - 89);
    else start.setMonth(start.getMonth() - 11);

    start.setHours(0, 0, 0, 0);

    // Revenue includes paid online orders and delivered COD orders.
    const collectedFilter = {
      createdAt: { $gte: start, $lte: now },
      $or: [
        { paymentStatus: "paid" },
        { paymentMethod: "cod", orderStatus: "delivered" }
      ]
    };

    const periodFilter = { createdAt: { $gte: start, $lte: now } };
    const dateFormat = range === "12m" ? "%Y-%m" : "%Y-%m-%d";

    const [
      revenueRows,
      orderCount,
      customerCount,
      newCustomerCount,
      productCount,
      lowStockCount,
      trendRows,
      statusRows,
      paymentRows,
      topProducts,
      averageOrderRows
    ] = await Promise.all([
      Order.aggregate([
        { $match: collectedFilter },
        { $group: { _id: null, revenue: { $sum: "$total" } } }
      ]),
      Order.countDocuments(periodFilter),
      User.countDocuments({ role: "customer", isActive: true }),
      User.countDocuments({ role: "customer", isActive: true, createdAt: periodFilter.createdAt }),
      Product.countDocuments({ isActive: true }),
      Product.countDocuments({ isActive: true, stock: { $lte: 5 } }),
      Order.aggregate([
        { $match: collectedFilter },
        {
          $group: {
            _id: {
              $dateToString: {
                format: dateFormat,
                date: "$createdAt",
                timezone: "Asia/Kolkata"
              }
            },
            revenue: { $sum: "$total" },
            orders: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ]),
      Order.aggregate([
        { $match: periodFilter },
        { $group: { _id: "$orderStatus", count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      Order.aggregate([
        { $match: periodFilter },
        { $group: { _id: "$paymentStatus", count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      Order.aggregate([
        { $match: collectedFilter },
        { $unwind: "$items" },
        {
          $group: {
            _id: "$items.product",
            name: { $first: "$items.name" },
            quantity: { $sum: "$items.quantity" },
            revenue: {
              $sum: {
                $multiply: [
                  { $ifNull: ["$items.price", 0] },
                  { $ifNull: ["$items.quantity", 0] }
                ]
              }
            }
          }
        },
        { $sort: { quantity: -1, revenue: -1 } },
        { $limit: 8 }
      ]),
      Order.aggregate([
        { $match: periodFilter },
        { $group: { _id: null, average: { $avg: "$total" } } }
      ])
    ]);

    const revenue = revenueRows[0]?.revenue || 0;

    res.json({
      range,
      generatedAt: now,
      summary: {
        revenue,
        totalOrders: orderCount,
        totalCustomers: customerCount,
        newCustomers: newCustomerCount,
        totalProducts: productCount,
        lowStockProducts: lowStockCount,
        averageOrderValue: averageOrderRows[0]?.average || 0
      },
      salesTrend: trendRows.map(row => ({
        date: row._id,
        revenue: row.revenue,
        orders: row.orders
      })),
      orderStatuses: statusRows.map(row => ({
        status: row._id || "unknown",
        count: row.count
      })),
      paymentStatuses: paymentRows.map(row => ({
        status: row._id || "unknown",
        count: row.count
      })),
      topProducts: topProducts.map(row => ({
        id: row._id,
        name: row.name || "Product",
        quantity: row.quantity,
        revenue: row.revenue
      }))
    });
  } catch (error) {
    next(error);
  }
});

// Reports: all figures and rows come from MongoDB Order documents.
router.get("/reports", protect, adminOnly, async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const skip = (page - 1) * limit;
    const statuses = ["placed", "confirmed", "processing", "shipped", "delivered", "cancelled", "returned"];
    const payments = ["pending", "paid", "failed", "refunded"];
    const filter = {};

    if (req.query.status && req.query.status !== "all") {
      if (!statuses.includes(req.query.status)) return res.status(400).json({ message: "Invalid order status." });
      filter.orderStatus = req.query.status;
    }
    if (req.query.paymentStatus && req.query.paymentStatus !== "all") {
      if (!payments.includes(req.query.paymentStatus)) return res.status(400).json({ message: "Invalid payment status." });
      filter.paymentStatus = req.query.paymentStatus;
    }
    if (req.query.from || req.query.to) {
      const range = {};
      if (req.query.from) {
        const d = new Date(`${req.query.from}T00:00:00.000Z`);
        if (Number.isNaN(d.getTime())) return res.status(400).json({ message: "Invalid from date." });
        range.$gte = d;
      }
      if (req.query.to) {
        const d = new Date(`${req.query.to}T23:59:59.999Z`);
        if (Number.isNaN(d.getTime())) return res.status(400).json({ message: "Invalid to date." });
        range.$lte = d;
      }
      filter.createdAt = range;
    }
    const search = String(req.query.search || "").trim().slice(0, 100);
    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const rx = new RegExp(safe, "i");
      filter.$or = [
        { orderNumber: rx }, { "customer.name": rx },
        { "customer.email": rx }, { "customer.phone": rx }
      ];
    }

    const collectedFilter = {
      $and: [
        filter,
        { $or: [{ paymentStatus: "paid" }, { paymentMethod: "cod", orderStatus: "delivered" }] }
      ]
    };

    const [orders, total, totals, collected, collectedOrders, orderStatuses, paymentStatuses] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit)
        .select("orderNumber customer items subtotal shipping discount total paymentMethod paymentStatus orderStatus createdAt").lean(),
      Order.countDocuments(filter),
      Order.aggregate([{ $match: filter }, { $group: {
        _id: null, grossSales: { $sum: { $ifNull: ["$total", 0] } },
        averageOrderValue: { $avg: { $ifNull: ["$total", 0] } }
      }}]),
      Order.aggregate([{ $match: collectedFilter }, { $group: {
        _id: null, revenue: { $sum: { $ifNull: ["$total", 0] } }
      }}]),
      Order.countDocuments(collectedFilter),
      Order.aggregate([{ $match: filter }, { $group: { _id: "$orderStatus", count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
      Order.aggregate([{ $match: filter }, { $group: { _id: "$paymentStatus", count: { $sum: 1 } } }, { $sort: { count: -1 } }])
    ]);

    res.json({
      pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
      summary: {
        totalOrders: total,
        grossSales: totals[0]?.grossSales || 0,
        averageOrderValue: totals[0]?.averageOrderValue || 0,
        collectedRevenue: collected[0]?.revenue || 0,
        collectedOrders
      },
      orderStatuses: orderStatuses.map(x => ({ status: x._id || "unknown", count: x.count })),
      paymentStatuses: paymentStatuses.map(x => ({ status: x._id || "unknown", count: x.count })),
      orders: orders.map(o => ({
        id: o._id, orderNumber: o.orderNumber, customer: o.customer?.name || "Guest",
        email: o.customer?.email || "", phone: o.customer?.phone || "",
        items: (o.items || []).reduce((n, i) => n + (Number(i.quantity) || 0), 0),
        productNames: (o.items || []).map(i => i.name).filter(Boolean),
        subtotal: o.subtotal || 0, shipping: o.shipping || 0, discount: o.discount || 0,
        total: o.total || 0, paymentMethod: o.paymentMethod || "",
        paymentStatus: o.paymentStatus || "pending", orderStatus: o.orderStatus || "placed",
        createdAt: o.createdAt
      }))
    });
  } catch (error) { next(error); }
});

// CUSTOMER MANAGEMENT
router.get("/customers", protect, adminOnly, async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const search = String(req.query.search || "").trim().toLowerCase();
    const type = String(req.query.type || "all");
    const status = String(req.query.status || "all");

    const [users, orders] = await Promise.all([
      User.find({ role: "customer" })
        .select("name email phone isActive createdAt")
        .lean(),
      Order.find({})
        .select("user customer total paymentMethod paymentStatus orderStatus createdAt orderNumber items")
        .sort({ createdAt: -1 }).lean()
    ]);

    const map = new Map();

    for (const user of users) {
      const email = String(user.email || "").trim().toLowerCase();
      if (!email) continue;
      map.set(email, {
        id: String(user._id), name: user.name || "Customer",
        email, phone: user.phone || "", isRegistered: true,
        isActive: user.isActive !== false, createdAt: user.createdAt,
        totalOrders: 0, totalSpent: 0, lastOrderAt: null
      });
    }

    for (const order of orders) {
      const email = String(order.customer?.email || "").trim().toLowerCase();
      if (!email) continue;

      let customer = map.get(email);
      if (!customer) {
        customer = {
          id: "guest-" + email,
          name: order.customer?.name || "Guest Customer",
          email, phone: order.customer?.phone || "",
          isRegistered: false, isActive: null,
          createdAt: order.createdAt, totalOrders: 0,
          totalSpent: 0, lastOrderAt: null
        };
        map.set(email, customer);
      }

      customer.totalOrders += 1;
      if (order.paymentStatus === "paid" ||
          (order.paymentMethod === "cod" && order.orderStatus === "delivered")) {
        customer.totalSpent += Number(order.total || 0);
      }
      if (!customer.lastOrderAt || new Date(order.createdAt) > new Date(customer.lastOrderAt)) {
        customer.lastOrderAt = order.createdAt;
      }
      if (!customer.phone && order.customer?.phone) customer.phone = order.customer.phone;
      if ((!customer.name || customer.name === "Customer") && order.customer?.name) {
        customer.name = order.customer.name;
      }
    }

    let result = Array.from(map.values());

    if (search) {
      result = result.filter(c =>
        [c.name, c.email, c.phone].join(" ").toLowerCase().includes(search)
      );
    }
    if (type === "registered") result = result.filter(c => c.isRegistered);
    if (type === "guest") result = result.filter(c => !c.isRegistered);
    if (status === "active") result = result.filter(c => c.isRegistered && c.isActive);
    if (status === "inactive") result = result.filter(c => c.isRegistered && !c.isActive);

    result.sort((a, b) =>
      new Date(b.lastOrderAt || b.createdAt || 0) -
      new Date(a.lastOrderAt || a.createdAt || 0)
    );

    const total = result.length;
    const customers = result.slice((page - 1) * limit, page * limit);

    res.json({
      customers,
      pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
      summary: {
        totalCustomers: map.size,
        registeredCustomers: Array.from(map.values()).filter(c => c.isRegistered).length,
        guestCustomers: Array.from(map.values()).filter(c => !c.isRegistered).length,
        totalOrders: orders.length
      }
    });
  } catch (error) { next(error); }
});

router.get("/customers/:email", protect, adminOnly, async (req, res, next) => {
  try {
    const email = decodeURIComponent(req.params.email || "").trim().toLowerCase();
    if (!email || email.length > 254) {
      return res.status(400).json({ message: "Invalid customer email." });
    }

    const user = await User.findOne({ email, role: "customer" })
      .select("name email phone isActive createdAt").lean();

    const orderFilter = user
      ? { $or: [{ "customer.email": email }, { user: user._id }] }
      : { "customer.email": email };

    const orders = await Order.find(orderFilter)
      .select("orderNumber customer items subtotal shipping discount total paymentMethod paymentStatus orderStatus createdAt")
      .sort({ createdAt: -1 }).lean();

    const customer = {
      id: user ? String(user._id) : "guest-" + email,
      name: user?.name || orders[0]?.customer?.name || "Guest Customer",
      email,
      phone: user?.phone || orders[0]?.customer?.phone || "",
      isRegistered: Boolean(user),
      isActive: user ? user.isActive !== false : null,
      createdAt: user?.createdAt || orders[orders.length - 1]?.createdAt || null,
      totalOrders: orders.length,
      totalSpent: orders.reduce((sum, order) => {
        const collected = order.paymentStatus === "paid" ||
          (order.paymentMethod === "cod" && order.orderStatus === "delivered");
        return sum + (collected ? Number(order.total || 0) : 0);
      }, 0)
    };

    res.json({ customer, orders });
  } catch (error) { next(error); }
});

router.patch("/customers/:id/status", protect, adminOnly, async (req, res, next) => {
  try {
    const status = req.body?.status;
    if (!["active", "inactive"].includes(status)) {
      return res.status(400).json({ message: "Status must be active or inactive." });
    }

    const user = await User.findOneAndUpdate(
      { _id: req.params.id, role: "customer" },
      { $set: { isActive: status === "active" } },
      { new: true, runValidators: true }
    ).select("name email phone isActive createdAt");

    if (!user) return res.status(404).json({ message: "Registered customer not found." });
    res.json({ message: "Customer status updated.", customer: user });
  } catch (error) { next(error); }
});

module.exports = router;



