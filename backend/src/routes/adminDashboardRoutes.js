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

module.exports = router;
