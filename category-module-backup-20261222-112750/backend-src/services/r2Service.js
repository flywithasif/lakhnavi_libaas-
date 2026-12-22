const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const crypto = require("crypto");

function getR2Client() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) {
    throw new Error("Cloudflare R2 is not configured");
  }

  return new S3Client({
    region: "auto",
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: R2_ACCESS_KEY_ID,
      secretAccessKey: R2_SECRET_ACCESS_KEY
    }
  });
}

async function createUploadUrl({ contentType }) {
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif"];
  if (!allowed.includes(contentType)) throw new Error("Unsupported image type");

  const bucket = process.env.R2_BUCKET_NAME;
  if (!bucket) throw new Error("R2 bucket is not configured");

  const key = `products/${Date.now()}-${crypto.randomBytes(8).toString("hex")}`;
  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType
  });

  const uploadUrl = await getSignedUrl(getR2Client(), command, { expiresIn: 300 });
  const base = (process.env.R2_PUBLIC_URL || "").replace(/\/$/, "");

  return {
    uploadUrl,
    key,
    publicUrl: base ? `${base}/${key}` : null,
    expiresIn: 300
  };
}

module.exports = { createUploadUrl };
