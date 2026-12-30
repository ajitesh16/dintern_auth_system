const User=require("../models/User");
const {publicUser}=require("./authController");
async function dashboard(req,res){const totalUsers=await User.countDocuments();const students=await User.countDocuments({role:"student"});const admins=await User.countDocuments({role:"admin"});res.json({success:true,message:"Welcome to the admin dashboard.",statistics:{totalUsers,students,admins}});}
async function listUsers(req,res,next){try{const users=await User.find().sort({createdAt:-1});res.json({success:true,count:users.length,users:users.map(publicUser)});}catch(e){next(e);}}
async function updateRole(req,res,next){
 try{
  const {role}=req.body;
  if(!["student","admin"].includes(role)) return res.status(400).json({success:false,message:"Role must be either student or admin."});
  if(req.params.id===req.user.id) return res.status(400).json({success:false,message:"You cannot change your own role."});
  const user=await User.findById(req.params.id);
  if(!user) return res.status(404).json({success:false,message:"User not found."});
  user.role=role;await user.save();res.json({success:true,message:"User role updated.",user:publicUser(user)});
 }catch(e){next(e);}
}
module.exports={dashboard,listUsers,updateRole};
