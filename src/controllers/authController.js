const bcrypt=require("bcryptjs");
const User=require("../models/User");
const generateToken=require("../utils/generateToken");
const publicUser=u=>({id:u._id,name:u.name,email:u.email,role:u.role,createdAt:u.createdAt});
async function register(req,res,next){
 try{
  const {name,email,password}=req.body;
  if(!name||!email||!password) return res.status(400).json({success:false,message:"Name, email and password are required."});
  if (
  typeof email !== "string" ||
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
) {
  return res.status(400).json({
    success: false,
    message: "Please provide a valid email address."
  });
}
  if(typeof password!=="string"||password.length<8) return res.status(400).json({success:false,message:"Password must be at least 8 characters long."});
  const normalized=email.toLowerCase().trim();
  if(await User.findOne({email:normalized})) return res.status(409).json({success:false,message:"An account with this email already exists."});
  const hashed=await bcrypt.hash(password,Number(process.env.BCRYPT_SALT_ROUNDS)||12);
  const user=await User.create({name:name.trim(),email:normalized,password:hashed,role:"student"});
  return res.status(201).json({success:true,message:"Registration successful.",token:generateToken(user),user:publicUser(user)});
 }catch(e){next(e);}
}
async function login(req,res,next){
 try{
  const {email,password}=req.body;
  if(!email||!password) return res.status(400).json({success:false,message:"Email and password are required."});
  const user=await User.findOne({email:String(email).toLowerCase().trim()}).select("+password");
  if(!user||!(await bcrypt.compare(password,user.password))) return res.status(401).json({success:false,message:"Invalid email or password."});
  return res.json({success:true,message:"Login successful.",token:generateToken(user),user:publicUser(user)});
 }catch(e){next(e);}
}
function me(req,res){res.json({success:true,user:publicUser(req.user)});}
module.exports={register,login,me,publicUser};
