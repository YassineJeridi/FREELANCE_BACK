const Portfolio = require("../Models/Portfolio");
const Project = require("../Models/Project");

// Add a new project
exports.addProject = async (req, res) => {
  try {
    const { userId, portfolioId } = req.params;
    if (!userId || !portfolioId) {
      return res
        .status(400)
        .json({ message: "User ID and Portfolio ID are required" });
    }

    const pictures = req.files ? req.files.map((file) => file.path) : [];
    const { title, description, technologies, link } = req.body;

    if (!title || !description || !technologies || !link) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Create the project
    const newProject = await new Project({
      title,
      description,
      technologies,
      link,
      pictures,
      contributers: [userId],
      portfolio: portfolioId,
    }).save();

    // Add the project ID to the portfolio's projects array
    const updatedPortfolio = await Portfolio.findByIdAndUpdate(
      portfolioId,
      { $push: { projects: newProject._id } },
      { new: true }
    );

    if (!updatedPortfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }

    res.status(201).json({
      message: "Project added and linked to portfolio",
      project: newProject,
      portfolio: updatedPortfolio,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to add new project", details: error.message });
  }
};

// Update an existing project
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, pictures, date, technologies } = req.body;

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      { title, description, pictures, date, technologies },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedProject) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json(updatedProject);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to update project", details: error.message });
  }
};

// Get project by ID
exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id).populate("portfolio contributers");
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.status(200).json(project);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve project", details: error.message });
  }
};

// Get all projects
exports.getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate("portfolio contributers");

    res.status(200).json(projects);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to retrieve projects", details: error.message });
  }
};

// Delete project by ID
exports.deleteProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProject = await Project.findByIdAndDelete(id);
    if (!deletedProject) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Remove the project from the portfolio
    await Portfolio.findByIdAndUpdate(deletedProject.portfolio, {
      $pull: { projects: id },
    });

    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Failed to delete project", details: error.message });
  }
};
