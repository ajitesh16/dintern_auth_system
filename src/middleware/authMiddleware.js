const jwt = require("jsonwebtoken");
const User = require("../models/User");
async function protect(req,res,next) {
  try {
    const [scheme,token] = (req.headers.authorization || "").split(" ");
    if (scheme !== "Bearer" || !token) return res.status(401).json({success:false,message:"Authentication required. Provide a Bearer token."});
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    const user = await User.findById(decoded.sub);
    if (!user) return res.status(401).json({success:false,message:"User account no longer exists."});
    req.user = user; next();
  } catch { return res.status(401).json({success:false,message:"Invalid or expired token."}); }
}
module.exports = {protect};
