const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports =async (req, res, next) =>{
  let token = req.header("Authorization")?.replace("Bearer ", "");

  if(!token) return res.status(401).json({msg: "No token, Authorization Denied"});

  try{
    const decode= jwt.verify(token, process.env.JWT_SECRET);
    req.userId=decode.userId;

    req.user = await User.findById(req.userId).select("-password");
    next();
  } catch (error){
    res.status(401).json({
      msg: "Token is not valid"
    });
  }
}