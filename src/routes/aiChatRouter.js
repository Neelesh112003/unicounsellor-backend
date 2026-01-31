const express =require("express");
const aiChatRouter =express.Router();
const auth = require("../middleware/auth");
const aiChatController= require("../controllers/aiChatController");

aiChatRouter.post("/chat", auth, aiChatController.chatWithAI);

module.exports=aiChatRouter;