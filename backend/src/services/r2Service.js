const {S3Client,PutObjectCommand}=require("@aws-sdk/client-s3");
const {getSignedUrl}=require("@aws-sdk/s3-request-presigner");
const crypto=require("crypto");
function getR2Client(){
 const {R2_ACCOUNT_ID,R2_ACCESS_KEY_ID,R2_SECRET_ACCESS_KEY}=process.env;
 if(!R2_ACCOUNT_ID||!R2_ACCESS_KEY_ID||!R2_SECRET_ACCESS_KEY)throw new Error("Cloudflare R2 is not configured");
 return new S3Client({region:"auto",endpoint:`https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,credentials:{accessKeyId:R2_ACCESS_KEY_ID,secretAccessKey:R2_SECRET_ACCESS_KEY}});
}
async function createUploadUrl({contentType,folder="products",size}){
 if(!["image/jpeg","image/png","image/webp","image/avif"].includes(contentType))throw new Error("Unsupported image type");
 if(!["products","banners"].includes(folder))throw new Error("Invalid upload folder");
 if(folder==="banners"&&(!Number(size)||Number(size)>2*1024*1024))throw new Error("Banner maximum size 2 MB hai.");
 const bucket=process.env.R2_BUCKET_NAME;if(!bucket)throw new Error("R2 bucket is not configured");
 const key=`${folder}/${Date.now()}-${crypto.randomBytes(8).toString("hex")}`;
 const uploadUrl=await getSignedUrl(getR2Client(),new PutObjectCommand({Bucket:bucket,Key:key,ContentType:contentType}),{expiresIn:300});
 const base=(process.env.R2_PUBLIC_URL||"").replace(/\/$/,"");
 return {uploadUrl,key,publicUrl:base?`${base}/${key}`:null,expiresIn:300};
}
module.exports={createUploadUrl};

