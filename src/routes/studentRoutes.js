const router=require("express").Router();
const {protect}=require("../middleware/authMiddleware");
const authorize=require("../middleware/roleMiddleware");
router.get("/dashboard",protect,authorize("student"),(req,res)=>res.json({success:true,message:`Welcome, ${req.user.name}. This is the student dashboard.`}));
module.exports=router;
