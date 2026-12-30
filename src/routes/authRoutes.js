const router=require("express").Router();
const {register,login,me}=require("../controllers/authController");
const {protect}=require("../middleware/authMiddleware");
const {authLimiter}=require("../middleware/rateLimitMiddleware");
router.post("/register",authLimiter,register);
router.post("/login",authLimiter,login);
router.get("/me",protect,me);
module.exports=router;
