const router = require("express").Router();
const Category = require("../models/Category");
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/auth");

const slugify = value => String(value || "")
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "")
  .slice(0, 80);

async function syncLegacyCategories() {
  const names = await Product.distinct("category");
  for (const rawName of names) {
    const name = String(rawName || "").trim();
    if (!name) continue;
    const slug = slugify(name);
    if (!slug) continue;
    await Category.updateOne(
      { name: new RegExp("^" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i") },
      { $setOnInsert: { name, slug, isActive: true, sortOrder: 0 } },
      { upsert: true }
    );
  }
}

function serialize(category, productCount = 0) {
  return {
    id: String(category._id),
    name: category.name,
    slug: category.slug,
    description: category.description || "",
    image: category.image || "",
    isActive: category.isActive,
    status: category.isActive ? "Visible" : "Hidden",
    sortOrder: category.sortOrder || 0,
    productCount,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt
  };
}

// Public storefront categories
router.get("/", async (req, res, next) => {
  try {
    await syncLegacyCategories();
    const categories = await Category.find({ isActive: true }).sort({ sortOrder: 1, name: 1 });
    const counts = await Product.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);
    const countMap = new Map(counts.map(item => [String(item._id).toLowerCase(), item.count]));
    res.json({
      categories: categories.map(item =>
        serialize(item, countMap.get(item.name.toLowerCase()) || 0)
      )
    });
  } catch (error) { next(error); }
});

// Admin category list, including hidden categories
router.get("/admin-list", protect, adminOnly, async (req, res, next) => {
  try {
    await syncLegacyCategories();
    const categories = await Category.find().sort({ sortOrder: 1, name: 1 });
    const counts = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);
    const countMap = new Map(counts.map(item => [String(item._id).toLowerCase(), item.count]));
    res.json({
      categories: categories.map(item =>
        serialize(item, countMap.get(item.name.toLowerCase()) || 0)
      )
    });
  } catch (error) { next(error); }
});

// Create category
router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    if (!name) return res.status(400).json({ message: "Category name is required." });

    const slug = slugify(req.body.slug || name);
    if (!slug) return res.status(400).json({ message: "Valid category name is required." });

    const duplicate = await Category.findOne({
      $or: [
        { slug },
        { name: new RegExp("^" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i") }
      ]
    });
    if (duplicate) return res.status(409).json({ message: "This category already exists." });

    const category = await Category.create({
      name,
      slug,
      description: String(req.body.description || "").trim(),
      image: String(req.body.image || "").trim(),
      isActive: req.body.isActive !== false,
      sortOrder: Math.max(0, Number(req.body.sortOrder) || 0)
    });

    res.status(201).json({ category: serialize(category) });
  } catch (error) { next(error); }
});

// Edit category; existing product category values are updated on rename
router.patch("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found." });

    const oldName = category.name;
    const nextName = req.body.name === undefined ? oldName : String(req.body.name).trim();
    if (!nextName) return res.status(400).json({ message: "Category name is required." });

    const nextSlug = slugify(req.body.slug || nextName);
    const duplicate = await Category.findOne({
      _id: { $ne: category._id },
      $or: [
        { slug: nextSlug },
        { name: new RegExp("^" + nextName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "i") }
      ]
    });
    if (duplicate) return res.status(409).json({ message: "Another category already uses this name." });

    category.name = nextName;
    category.slug = nextSlug;
    if (req.body.description !== undefined) category.description = String(req.body.description).trim();
    if (req.body.image !== undefined) category.image = String(req.body.image).trim();
    if (req.body.isActive !== undefined) category.isActive = Boolean(req.body.isActive);
    if (req.body.sortOrder !== undefined) category.sortOrder = Math.max(0, Number(req.body.sortOrder) || 0);

    if (oldName !== nextName) {
      await Product.updateMany({ category: oldName }, { $set: { category: nextName } });
    }

    await category.save();
    const productCount = await Product.countDocuments({ category: category.name });
    res.json({ category: serialize(category, productCount) });
  } catch (error) { next(error); }
});

// Delete only when no products are assigned
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found." });

    const productCount = await Product.countDocuments({ category: category.name });
    if (productCount > 0) {
      return res.status(409).json({
        message: `This category has ${productCount} product(s). Move those products to another category before deleting it.`,
        productCount
      });
    }

    await category.deleteOne();
    res.json({ message: "Category deleted successfully." });
  } catch (error) { next(error); }
});

module.exports = router;
