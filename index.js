const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes import
const userRoutes = require("./Routes/userRoutes");
const projectRoutes = require("./Routes/projectRoutes");
const portfolioRoutes = require("./Routes/portfolioRoutes");
const postRoutes = require("./Routes/postRoutes");

const app = express();
app.use(cors());
const env = require("dotenv").config();
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL;
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(MONGO_URL, {})
  .then(() => console.log("Connected to the database"))
  .catch((error) => console.error("Not connected, error: ", error));

// Use the routes
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/portfolios", portfolioRoutes);
app.use("/api/posts", postRoutes);

// Protected route
app.get("/api/protected", (req, res) => {
  res.json({ message: "This is a protected route", user: req.user });
});

// File upload
const fs = require("fs");
const path = require("path");

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Serve static files from the "uploads" folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Start the server
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
