const express = require("express");
const router = express.Router();
const upload = require("../Middleware/upload");
const postController = require("../Controllers/postController");


router.post("/addPost/:userId", upload.array("pictures"), (req, res, next) => {
    console.log("[DEBUG] Headers:", req.headers);
    console.log("[DEBUG] Body:", req.body);
    console.log("[DEBUG] Files:", req.files); // Should show uploaded files
    next();
}, postController.addPost);

router.get("/getPostsByUserId/:userId", postController.getPostsByUserId);
router.get("/getPost/:id", postController.getPostById);
router.get("/getPosts", postController.getAllPosts);
router.put("/updatePost/:id", postController.updatePost);
router.delete("/deletePost/:id", postController.deletePost);



module.exports = router;