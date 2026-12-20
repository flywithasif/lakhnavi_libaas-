const mongoose = require("mongoose");

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    console.warn("MongoDB URI missing. Database-dependent APIs are unavailable.");
    return false;
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
  return true;
}

module.exports = connectDB;
