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
module.exports = router;

