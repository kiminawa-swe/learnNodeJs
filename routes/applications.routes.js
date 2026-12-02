const express=require("express");
const router=express.Router();
const controller=require("../controllers/applications.controllers");

router.get("/",controller.getAllApplications);
router.get("/stats",controller.getStatus);
router.get("/:id",controller.getApplicationbyID);
module.exports=router;

