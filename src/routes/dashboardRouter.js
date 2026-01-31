const express =require("express");
const dashboardRouter = express.Router();

const auth=require("../middleware/auth");

const dashboardController=require("../controllers/dashboardController");

dashboardRouter.get("/", auth, dashboardController.getDashboard);

module.exports=dashboardRouter;