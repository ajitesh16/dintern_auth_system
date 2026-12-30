const jwt = require("jsonwebtoken");
module.exports = user => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing from .env");
  return jwt.sign({sub:user._id.toString(),role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN || "1h"});
};
