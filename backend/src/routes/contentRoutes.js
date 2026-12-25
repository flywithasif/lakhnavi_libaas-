const router = require("express").Router();
const StoreContent = require("../models/StoreContent");
const { protect, adminOnly } = require("../middleware/auth");

const sections = ["suits", "sarees", "bestSellers", "anarkali", "newArrivals"];

const navigationKeys = [
  "shopAll", "suits", "sarees", "chikankari",
  "anarkali", "bestSellers", "newArrivals"
];

function clean(list, max, label) {
  if (!Array.isArray(list) || list.length > max) {
    throw new Error(`${label}: maximum ${max} banners allowed.`);
  }

  return list.map((b, i) => {
    if (!b?.imageUrl || !/^https?:\/\//i.test(b.imageUrl)) {
      throw new Error("Banner image URL invalid hai.");
    }

    return {
      imageUrl: b.imageUrl,
      alt: String(b.alt || "").slice(0, 180),
      title: String(b.title || "").slice(0, 120),
      subtitle: String(b.subtitle || "").slice(0, 240),
      buttonText: String(b.buttonText || "").slice(0, 40),
      link: String(b.link || "").slice(0, 500),
      active: b.active !== false,
      order: i
    };
  });
}

router.get("/", async (req, res, next) => {
  try {
    const doc = await StoreContent.findOne({ key: "main" }).lean();

    res.json({
      content: doc || {
        heroBanners: [],
        navigationBanners: [],
        navigationPageBanners: {},
        sectionBanners: {}
      }
    });
  } catch (e) {
    next(e);
  }
});

router.put("/", protect, adminOnly, async (req, res, next) => {
  try {
    const b = req.body || {};
    const sectionBanners = {};
    const navigationPageBanners = {};

    for (const k of sections) {
      sectionBanners[k] = clean(
        b.sectionBanners?.[k] || [], 4, k
      );
    }

    for (const k of navigationKeys) {
      navigationPageBanners[k] = clean(
        b.navigationPageBanners?.[k] || [], 4, `Navigation ${k}`
      );
    }

    const content = await StoreContent.findOneAndUpdate(
      { key: "main" },
      {
        $set: {
          heroBanners: clean(b.heroBanners || [], 10, "Homepage hero"),
          navigationPageBanners,
          sectionBanners
        }
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.json({ message: "Banner content saved.", content });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

module.exports = router;
