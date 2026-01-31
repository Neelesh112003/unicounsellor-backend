const express=require("express");
const universityRouter=express.Router();

const auth = require("../middleware/auth");

const universityController = require("../controllers/universityController");

universityRouter.get('/universities',  universityController.getAllUniversities)

universityRouter.get("/recommendations", auth, universityController.getRecommendedUniversities);

universityRouter.post('/shortlist', auth, universityController.addToShortlist);

universityRouter.delete('/shortlist/:universityId', auth, universityController.removeFromShortlist);

universityRouter.get('/shortlist', auth, universityController.getUserShortlist);

universityRouter.post("/lock", auth, universityController.lockUniversity);

universityRouter.get("/locked", auth, universityController.getLockedUniversity);

module.exports=universityRouter;