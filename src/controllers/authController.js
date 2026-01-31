const bcrypt = require("bcryptjs");
const User =require("../models/User");
const jwt =require("jsonwebtoken")

exports.signup = async(req, res, next)=>{
  const {name, email, password} = req.body;

  try{
    let user = await User.findOne({email});
    if(user) return res.status(400).json({msg: "User Already Exist"});

    const salt= await bcrypt.genSalt(10);
    const hashedPassword= await bcrypt.hash(password, salt);

    user = new User({
      name, 
      email,
      password: hashedPassword,
      stage: "ONBOARDING_INCOMPLETE"
    });

    await user.save();

    const payload ={userId: user._id};
    const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRE});

    res.status(201).json({
      msg: "User Created Successfully",
      token,
      userId: user._id,
      stage: user.stage
    });
  } catch (error){
    console.log(error);
    res.status(500).json({
      msg: "Server error"
    });
  }
};

exports.login= async (req, res, next)=>{
  const {email, password} =req.body;

  try{
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({
      msg: "Invalid Email or Password"
    });

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({
      msg: "Invalid Email or Password"
    });

    const payload ={userId: user._id};
    const token = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRE});


    res.json({
      msg: "Login Successful",
      token,
      userId: user._id,
      stage: user.stage
    });
  } catch(error){
    console.log(error);
    res.status(500).json({
      msg: "Server error"
    });
  }
}