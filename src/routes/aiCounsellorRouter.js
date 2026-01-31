const express = require("express");
const aiCounsellorRouter = express.Router();
const auth =require('../middleware/auth');
const aiCounsellorController=require('../controllers/aiCounsellorController');

aiCounsellorRouter.get("/", auth, aiCounsellorController.aiCounsellor);

module.exports = aiCounsellorRouter;
