const express = require("express");
const router = express.Router();
const applicationController = require("../Controllers/applicationController");

router.post("/addApplication/:applicantId/:postId",applicationController.addApplication);
router.get("/getApplicationsByApplicantId/:applicantId",applicationController.getApplicationsByApplicantId);
router.get("/getApplicationsByPostId/:postId",applicationController.getApplicationsByPostId);
router.get("/getApplication/:id", applicationController.getApplicationById);
router.put("/updateApplication/:id", applicationController.updateApplication);
router.put("/changeApplicationStatus/:id",applicationController.changeApplicationStatus);
router.delete("/deleteApplication/:id",applicationController.deleteApplication);

module.exports = router;
