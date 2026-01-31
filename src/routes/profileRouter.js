const express =require("express");
const profileController=require("../controllers/profileController")
const auth=require("../middleware/auth");

const profileRouter=express.Router();

profileRouter.post("/onboarding",auth,profileController.createOrUpdateProfile);

profileRouter.get("/me",auth,profileController.getProfile);

profileRouter.put('/me', auth, profileController.createOrUpdateProfile)

module.exports=profileRouter;