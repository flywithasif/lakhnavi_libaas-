const router = require("express").Router();
const mongoose = require("mongoose");

router.get("/", (req, res) => {
  res.json({
    success: true,
    service: "Lakhnavi Libaas API",
    status: "running",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
