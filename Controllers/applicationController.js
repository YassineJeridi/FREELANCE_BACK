const Application = require("../Models/Application");

// Add a new application
exports.addApplication = async (req, res) => {
  try {
    const { applicantId, postId } = req.params;
    const { informations } = req.body;

    if (!applicantId || !postId) {
      return res.status(400).json({ message: "Applicant ID and Post ID are required" });
    }

    if (!informations) {
      return res.status(400).json({ message: "Application informations are required" });
    }

    const newApplication = await new Application({
      status: "not read",
      informations,
      post: postId,
      applicant: applicantId,
    }).save();

    res.status(201).json({ message: "Application created", application: newApplication });
  } catch (error) {
    res.status(500).json({ error: "Failed to create application", details: error.message });
  }
};

// Get applications by applicant ID
exports.getApplicationsByApplicantId = async (req, res) => {
  try {
    const { applicantId } = req.params;

    if (!applicantId) {
      return res.status(400).json({ message: "Applicant ID is required" });
    }

    const applications = await Application.find({ applicant: applicantId }).populate("post");

    if (!applications || applications.length === 0) {
      return res.status(404).json({ message: "No applications found for this applicant" });
    }

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve applications", details: error.message });
  }
};

// Get applications by post ID
exports.getApplicationsByPostId = async (req, res) => {
  try {
    const { postId } = req.params;

    if (!postId) {
      return res.status(400).json({ message: "Post ID is required" });
    }

    const applications = await Application.find({ post: postId }).populate("applicant");

    if (!applications || applications.length === 0) {
      return res.status(404).json({ message: "No applications found for this post" });
    }

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve applications", details: error.message });
  }
};

// Update an application by ID
exports.updateApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, informations } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Application ID is required" });
    }

    const updatedApplication = await Application.findByIdAndUpdate(
      id,
      { status, informations },
      { new: true, runValidators: true }
    );

    if (!updatedApplication) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json({ message: "Application updated", application: updatedApplication });
  } catch (error) {
    res.status(500).json({ error: "Failed to update application", details: error.message });
  }
};

// Change the status of an application
exports.changeApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Application ID is required" });
    }

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const updatedApplication = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedApplication) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json({ message: "Application status updated", application: updatedApplication });
  } catch (error) {
    res.status(500).json({ error: "Failed to update application status", details: error.message });
  }
};

// Delete an application by ID
exports.deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Application ID is required" });
    }

    const deletedApplication = await Application.findByIdAndDelete(id);

    if (!deletedApplication) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json({ message: "Application deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete application", details: error.message });
  }
};

// Get application by ID
exports.getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Application ID is required" });
    }

    const application = await Application.findById(id).populate("post").populate("applicant");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve application", details: error.message });
  }
};
