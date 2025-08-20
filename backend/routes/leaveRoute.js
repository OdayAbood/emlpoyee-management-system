const express = require("express");

const router = express.Router();

const {newLeave , deleteLeave , giveProjectToTeam , showDetailLeave , getAllLeaves, giveLeave, refuseLeave, getLeavellUser} = require("../controller/leaveController");

const requireOwner = require("../middleware/requireOwner");

const requireAuth = require("../middleware/rqeuireAuth");

router.get("/allleavess" ,requireOwner , getAllLeaves);

router.post("/newleave" , requireAuth ,newLeave);

router.delete("/delete/:leaveid" , requireAuth, deleteLeave);

router.patch("/accept/:leaveid" ,requireOwner , giveLeave );

router.patch("/refuse/:leaveid" ,requireOwner , refuseLeave );

// router.patch("/toteam/:projectid" ,requireOwner ,giveProjectToTeam);
router.get("/leaves/user" , requireAuth ,getLeavellUser )

router.get("/:leaveid" ,requireOwner , showDetailLeave );


module.exports = router ;