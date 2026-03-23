const User = require("../Models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const blacklist = new Set();


///////////////////////////////////////USER//////////////////////////////////



//log in
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1h", 
    });

    res.status(200).json({ 
      message: "Login successful", 
      token, 
      user: { id: user._id, name: user.name, role: user.role } 
  });
  
  } catch (error) {
    res.status(500).json({ error: "Login failed", details: error.message });
  }
};


//validate token
exports.validateToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (blacklist.has(token)) {
    return res.status(401).json({ message: "Token is invalidated" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};



//get logged in user
exports.getLoggedInUser = async (req, res) => {
  try {
    const { id } = req.user;
    const user = await User.findById(id).select("name email role");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user details", details: error.message });
  }
};



//log out
exports.logout = (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (token) {
    blacklist.add(token);
  }
  res.status(200).json({ message: "Logged out successfully" });
};


// Add User
exports.addUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Ensure role is valid
    if (!["Client", "Freelancer", "User"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    // Create and save user
    const newUser = await new User({ name, email, password, role }).save();
    res.status(201).json({ message: `${name} added successfully`, user: newUser });
  } catch (error) {
    res.status(500).json({ error: "Failed to add new user", details: error.message });
  }
};

// Update User
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    // Ensure valid role if provided
    if (role && !["Client", "Freelancer"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const updatedUser = await User.findByIdAndUpdate(id, { name, email, password, role }, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: "Failed to update user", details: error.message });
  }
};

// Delete User
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user", details: error.message });
  }
};

// Get a Single User
exports.getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve user", details: error.message });
  }
};

// Get All Users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve users", details: error.message });
  }
};






///////////////////////////////////////////FREELANCER////////////////////////////////////////////////////


//Add freelancer
exports.addFreelancer = async (req, res) => {
  try {
    const { name, email, password, skills, ratings, portfolio } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newFreelancer = new User({
      name,
      email,
      password,
      role: "Freelancer",
      skills,
      ratings,
      portfolio,
    });

    await newFreelancer.save();

    res.status(201).json({ message: "Freelancer added successfully", freelancer: newFreelancer });
  } catch (error) {
    res.status(500).json({ error: "Failed to add freelancer", details: error.message });
  }
};


///////////////////////////////////////Client////////////////////////////////////////////////

exports.addClient = async (req, res) => {
  try {
    const { name, email, password, status } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newClient = new User({
      name,
      email,
      password,
      role: "Client",
      status,
    });

    await newClient.save();

    res.status(201).json({ message: "Client added successfully", client: newClient });
  } catch (error) {
    res.status(500).json({ error: "Failed to add client", details: error.message });
  }
};

////////////profile settings

// Add a Skill
exports.addSkill = async (req, res) => {
  try {
    const { id } = req.params; // User ID
    const { skill } = req.body;

    if (!skill) {
      return res.status(400).json({ message: "Skill is required" });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.skills.push(skill); // Add the new skill
    await user.save();

    res.status(200).json({ message: "Skill added successfully", skills: user.skills });
  } catch (error) {
    res.status(500).json({ error: "Failed to add skill", details: error.message });
  }
};

// Delete a Skill
exports.deleteSkill = async (req, res) => {
  try {
    const { id } = req.params; // User ID
    const { skill } = req.body;

    if (!skill) {
      return res.status(400).json({ message: "Skill is required" });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const skillIndex = user.skills.indexOf(skill);
    if (skillIndex === -1) {
      return res.status(404).json({ message: "Skill not found" });
    }

    user.skills.splice(skillIndex, 1); // Remove the skill
    await user.save();

    res.status(200).json({ message: "Skill deleted successfully", skills: user.skills });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete skill", details: error.message });
  }
};

// Add or Update Bio
exports.addOrUpdateBio = async (req, res) => {
  try {
    const { id } = req.params; // User ID
    const { bio } = req.body;

    if (!bio) {
      return res.status(400).json({ message: "Bio is required" });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { bio },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "Bio updated successfully", bio: user.bio });
  } catch (error) {
    res.status(500).json({ error: "Failed to update bio", details: error.message });
  }
};


