const express = require("express");
const router = express.Router();
const upload = require("../Middleware/upload");
const projectController = require("../Controllers/projectController");


router.post("/addProject/:userId/:portfolioId",upload.array("pictures"), projectController.addProject);
router.put("/updateProject/:id",upload.array("pictures"), projectController.updateProject);
router.get("/getAllProjects", projectController.getAllProjects);
router.get("/getProject/:id", projectController.getProjectById);
router.delete("/deleteProject/:id", projectController.deleteProjectById)



module.exports = router;