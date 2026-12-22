const router = require("express").Router();
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/auth");

const cleanList = value => Array.isArray(value) ? value.map(x => String(x).trim()).filter(Boolean) : [];
const slugify = value => String(value || "product").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || "product";
function normalizePayload(body = {}) {
  const images = cleanList(body.images).slice(0, 10);
  const image = String(body.image || images[0] || "").trim();
  const collections = cleanList(body.collections);
  const tag = String(body.tag || "").trim();
  if (!collections.length) {
    if (/new arrival/i.test(tag)) collections.push("new-arrivals");
    if (/best.?seller/i.test(tag)) collections.push("best-sellers");
    if (/last pieces/i.test(tag)) collections.push("last-pieces");
  }
  return {
    name: String(body.name || "").trim(),
    slug: slugify(body.slug || body.name),
    description: String(body.description || "").trim(),
    category: String(body.category || "Chikankari").trim(),
    collections: [...new Set(collections)],
    price: Number(body.price),
    oldPrice: Number(body.oldPrice || 0),
    sku: String(body.sku || "").trim(),
    stock: Math.max(0, Number(body.stock || 0)),
    sizes: cleanList(body.sizes),
    colors: cleanList(body.colors),
    image,
    images: [...new Set([image, ...images].filter(Boolean))].slice(0, 10),
    tag: tag || (collections[0] === "new-arrivals" ? "New Arrival" : collections[0] === "best-sellers" ? "Bestseller" : collections[0] === "last-pieces" ? "Last Pieces" : ""),
    isActive: body.status ? body.status === "Active" : body.isActive !== false,
    featured: Boolean(body.featured)
  };
}
function publicProduct(doc) {
  const p = doc.toObject ? doc.toObject() : doc;
  const approved = (p.reviews || []).filter(r => r.status === "Approved");
  const rating = approved.length ? approved.reduce((s, r) => s + Number(r.rating || 0), 0) / approved.length : 0;
  return { ...p, id: String(p._id || p.id), image: p.image || (p.images || [])[0] || "", images: (p.images || []).slice(0, 10), status: p.isActive ? "Active" : "Archived", reviews: approved, rating: Number(rating.toFixed(1)), reviewCount: approved.length };
}

// Public storefront listing: /?category=Suits&collection=new-arrivals&search=...
router.get("/", async (req, res, next) => {
  try {
    const { search, category, collection, page = 1, limit = 100 } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = new RegExp(`^${String(category).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
    if (collection) filter.collections = String(collection);
    if (search) filter.$text = { $search: search };
    const size = Math.min(Math.max(Number(limit) || 100, 1), 100);
    const current = Math.max(Number(page) || 1, 1);
    const [docs, total] = await Promise.all([
      Product.find(filter).sort({ featured: -1, createdAt: -1 }).skip((current - 1) * size).limit(size),
      Product.countDocuments(filter)
    ]);
    res.json({ products: docs.map(publicProduct), total, page: current, pages: Math.ceil(total / size) });
  } catch (e) { next(e); }
});

router.get("/admin-list", protect, adminOnly, async (req, res, next) => {
  try {
    const { search = "", status = "all", category = "" } = req.query;
    const filter = {};
    if (status === "active") filter.isActive = true;
    if (status === "archived") filter.isActive = false;
    if (category) filter.category = category;
    if (search) filter.$or = [{ name: new RegExp(search, "i") }, { sku: new RegExp(search, "i") }, { category: new RegExp(search, "i") }];
    const docs = await Product.find(filter).sort({ updatedAt: -1 }).limit(300);
    res.json({ products: docs.map(doc => ({ ...publicProduct(doc), reviews: doc.reviews || [] })), total: docs.length });
  } catch (e) { next(e); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isActive: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ product: publicProduct(product) });
  } catch (e) { next(e); }
});

router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const payload = normalizePayload(req.body);
    if (!payload.name || !Number.isFinite(payload.price) || payload.price <= 0 || !payload.category) return res.status(400).json({ message: "Name, category and valid price are required" });
    if (payload.images.length > 10) return res.status(400).json({ message: "Maximum 10 images allowed" });
    let slug = payload.slug, suffix = 1;
    while (await Product.exists({ slug })) slug = `${payload.slug}-${suffix++}`;
    const product = await Product.create({ ...payload, slug });
    res.status(201).json({ product: publicProduct(product) });
  } catch (e) { next(e); }
});

router.patch("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const payload = normalizePayload(req.body);
    if (!payload.name || !Number.isFinite(payload.price) || payload.price <= 0) return res.status(400).json({ message: "Name and valid price are required" });
    if (payload.images.length > 10) return res.status(400).json({ message: "Maximum 10 images allowed" });
    const existing = await Product.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Product not found" });
    const duplicate = await Product.findOne({ slug: payload.slug, _id: { $ne: existing._id } });
    if (duplicate) payload.slug = `${payload.slug}-${String(existing._id).slice(-5)}`;
    Object.assign(existing, payload);
    await existing.save();
    res.json({ product: publicProduct(existing) });
  } catch (e) { next(e); }
});

router.post("/:id/reviews", async (req, res, next) => {
  try {
    const name = String(req.body.name || "").trim();
    const text = String(req.body.text || "").trim();
    const rating = Number(req.body.rating);
    if (!name || !text || text.length > 2000 || !Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ message: "Please provide a name, review and rating from 1 to 5" });
    const product = await Product.findOne({ _id: req.params.id, isActive: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    product.reviews.push({ name, text, rating, status: "Pending" });
    await product.save();
    res.status(201).json({ message: "Review submitted and awaiting moderation" });
  } catch (e) { next(e); }
});

router.patch("/:id/reviews/:reviewId", protect, adminOnly, async (req, res, next) => {
  try {
    const status = String(req.body.status || "");
    if (!["Pending", "Approved", "Rejected"].includes(status)) return res.status(400).json({ message: "Invalid review status" });
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    const review = product.reviews.id(req.params.reviewId);
    if (!review) return res.status(404).json({ message: "Review not found" });
    review.status = status;
    await product.save();
    res.json({ product: publicProduct(product) });
  } catch (e) { next(e); }
});

router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product archived", product: publicProduct(product) });
  } catch (e) { next(e); }
});
module.exports = router;
