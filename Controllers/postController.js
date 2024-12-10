const Post = require("../Models/Post");

// Add a new post
exports.addPost = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const newPost = await new Post({
      publisher: userId,
    }).save();

    res.status(201).json({ message: "Post added", post: newPost });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to add new post", details: error.message });
  }
};



exports.getPostsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const post = await Post.findOne({ publisher: userId }).populate("publisher");
    if (!post) {
      return res.status(404).json({ message: "Post not found for this user" });
    }

    res.status(200).json(post);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve post", details: error.message });
  }
};



// Get portfolio by ID
exports.getPortfolioById = async (req, res) => {
  try {
    const { id } = req.params;

    const portfolio = await Portfolio.findById(id).populate("projects user");
    if (!portfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }

    res.status(200).json(portfolio);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve portfolio", details: error.message });
  }
};

// Get all portfolios
exports.getAllPortfolios = async (req, res) => {
  try {
    const portfolios = await Portfolio.find().populate("projects user");

    res.status(200).json(portfolios);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve portfolios", details: error.message });
  }
};

// Delete portfolio by ID
exports.deletePortfolioById = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedPortfolio = await Portfolio.findByIdAndDelete(id);
    if (!deletedPortfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }

    res.status(200).json({ message: "Portfolio deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to delete portfolio", details: error.message });
  }
};
