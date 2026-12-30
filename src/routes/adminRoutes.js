const router=require("express").Router();
const {protect}=require("../middleware/authMiddleware");
const authorize=require("../middleware/roleMiddleware");
const c=require("../controllers/adminController");
router.use(protect,authorize("admin"));
router.get("/dashboard",c.dashboard);
router.get("/users",c.listUsers);
router.patch("/users/:id/role",c.updateRole);
module.exports=router;
