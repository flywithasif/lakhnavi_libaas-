require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(",") : "http://localhost:5173",
  credentials: true
}));
app.use(express.json({
  limit: "1mb",
  verify: (req, res, buf) => { req.rawBody = buf; }
}));

app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-7",
  legacyHeaders: false
}));

app.use("/api/health", require("./routes/healthRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/discounts", require("./routes/discountRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/tickets", require("./routes/ticketRoutes"));
app.use("/api/shipping", require("./routes/shippingRoutes"));
app.use("/api/uploads", require("./routes/uploadRoutes"));
app.use("/api/content", require("./routes/contentRoutes"));
app.use("/api/admin", require("./routes/adminDashboardRoutes"));

app.use((req, res) => res.status(404).json({ message: "API route not found" }));

app.use((err, req, res, next) => {
  console.error(err);

  if (err.code === 11000) {
    return res.status(409).json({ message: "Duplicate record", fields: err.keyValue });
  }
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }
  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  res.status(err.status || 500).json({
    message: process.env.NODE_ENV === "production" ? "Server error" : err.message
  });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .catch(err => console.error("MongoDB connection failed:", err.message))
  .finally(() => {
    app.listen(PORT, () => console.log(`Lakhnavi Libaas API running on port ${PORT}`));
  });






