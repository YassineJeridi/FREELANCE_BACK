const express = require("express");
const router = express.Router();
const portfolioController = require("../Controllers/portfolioController");


router.post("/addPortfolio/:userId", portfolioController.addPortfolio);
router.get("/getPortfolioByUserId/:userId", portfolioController.getPortfolioByUserId);
router.get("getPortfolio/:id", portfolioController.getPortfolioById);
router.get("getPortfolios", portfolioController.getAllPortfolios);
router.delete("deletePortfolio", portfolioController.deletePortfolioById);

module.exports = router;