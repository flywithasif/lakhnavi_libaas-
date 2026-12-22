const router = require("express").Router();
const { protect, adminOnly } = require("../middleware/auth");
const { createUploadUrl } = require("../services/r2Service");

router.post("/presign", protect, adminOnly, async (req, res, next) => {
  try {
    const result = await createUploadUrl({ contentType: req.body.contentType });
    res.json(result);
  } catch (e) { next(e); }
});

module.exports = router;
