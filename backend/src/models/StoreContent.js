const mongoose = require("mongoose");

const banner = new mongoose.Schema({
  imageUrl: { type: String, required: true, trim: true },
  alt: { type: String, default: "" },
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" },
  buttonText: { type: String, default: "" },
  link: { type: String, default: "" },
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
});

const schema = new mongoose.Schema({
  key: { type: String, unique: true, default: "main" },
  heroBanners: { type: [banner], default: [] },

  // Retain legacy field without using it for individual pages.
  navigationBanners: { type: [banner], default: [] },

  navigationPageBanners: {
    shopAll: { type: [banner], default: [] },
    suits: { type: [banner], default: [] },
    sarees: { type: [banner], default: [] },
    chikankari: { type: [banner], default: [] },
    anarkali: { type: [banner], default: [] },
    bestSellers: { type: [banner], default: [] },
    newArrivals: { type: [banner], default: [] }
  },

  sectionBanners: {
    suits: { type: [banner], default: [] },
    sarees: { type: [banner], default: [] },
    bestSellers: { type: [banner], default: [] },
    anarkali: { type: [banner], default: [] },
    newArrivals: { type: [banner], default: [] }
  }
}, { timestamps: true });

module.exports = mongoose.models.StoreContent ||
  mongoose.model("StoreContent", schema);
