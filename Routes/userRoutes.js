const express = require("express");
const router = express.Router();
const UserController = require("../Controllers/userController");

// Public routes
router.post("/login", UserController.loginUser);
router.post("/logout", UserController.logout);
router.post("/addUser", UserController.addUser);
router.post("/addFreelancer", UserController.addFreelancer); // Unprotected
router.post("/addClient", UserController.addClient); // Unprotected

// Middleware to protect subsequent routes
router.use(UserController.validateToken);

// Protected routes
router.put("/updateUser/:id", UserController.updateUser);
router.delete("/deleteUser/:id", UserController.deleteUser);
router.get("/getUser/:id", UserController.getUser);
router.get("/getUsers", UserController.getUsers);
router.get("/me", UserController.getLoggedInUser);
router.patch("/:id/skills", UserController.addSkill);
router.delete("/:id/skills", UserController.deleteSkill);
router.patch("/:id/bio", UserController.addOrUpdateBio);

module.exports = router;
