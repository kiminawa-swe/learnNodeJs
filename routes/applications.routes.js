const express=require("express");
const router=express.Router();
const controller=require("../controllers/applications.controllers");

//GET
router.get("/",controller.getAllApplications);
router.get("/stats",controller.getStatus);
router.get("/:id",controller.getApplicationbyID);

//POST
router.post("/",controller.createApplications);

//Update
router.put("/:id",controller.updateApplications);

//Delete
router.delete("/:id",controller.deleteApplication);


module.exports=router;

