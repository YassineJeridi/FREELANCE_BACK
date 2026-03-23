const Post = require("../Models/Post");

// Add a new post
exports.addPost = async (req, res) => {
  try {
    const { userId } = req.params;
    const { title, description } = req.body;
    console.log('[DEBUG] req.files:', req.files);
    const pictures = req.files ? req.files.map((file) => file.path) : [];
    console.log('[DEBUG] Processed pictures:', pictures);
    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "the title and description are required" });
    }
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const newPost = await new Post({
      publisher: userId,
      pictures,
      title,
      description,
    }).save();

    res.status(201).json({ message: "Post added", post: newPost });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to add new post", details: error.message });
  }
};


//get posts by user
exports.getPostsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const post = await Post.findOne({ publisher: userId }).populate(
      "publisher"
    );
    if (!post) {
      return res.status(404).json({ message: "Posts not found for this user" });
    }

    res.status(200).json(post);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve post", details: error.message });
  }
};


//get post by id
exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID is required" });
    }

    const post = await Post.findById(id).populate(
      "publisher"
    );
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json(post);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve post", details: error.message });
  }
};

// Get all posts
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("publisher");

    if (!posts || posts.length === 0) {
      return res.status(404).json({ message: "No posts found" });
    }

    res.status(200).json(posts);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve posts", details: error.message });
  }
};

// Update a post by ID
exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, pictures } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Post ID is required" });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, description, pictures },
      { new: true, runValidators: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post updated", post: updatedPost });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to update post", details: error.message });
  }
};


// Delete a post by ID
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Post ID is required" });
    }

    const deletedPost = await Post.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to delete post", details: error.message });
  }
};

