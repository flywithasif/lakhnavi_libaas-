const router=require("express").Router();
const {protect,adminOnly}=require("../middleware/auth");
const {createUploadUrl}=require("../services/r2Service");
router.post("/presign",protect,adminOnly,async(req,res,next)=>{try{
 res.json(await createUploadUrl({contentType:req.body.contentType,folder:req.body.folder||"products",size:req.body.size}));
}catch(e){next(e)}});
module.exports=router;
