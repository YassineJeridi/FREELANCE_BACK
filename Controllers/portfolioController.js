const Portfolio = require("../Models/Portfolio");
const User = require("../Models/User");

// Add a new portfolio
exports.addPortfolio = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const newPortfolio = await new Portfolio({
      user: userId,
    }).save();

    res.status(201).json({ message: "Portfolio added", portfolio: newPortfolio });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to add new portfolio", details: error.message });
  }
};



exports.getPortfolioByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const portfolio = await Portfolio.findOne({ user: userId }).populate("projects user");
    if (!portfolio) {
      return res.status(404).json({ message: "Portfolio not found for this user" });
    }

    res.status(200).json(portfolio);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve portfolio", details: error.message });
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
