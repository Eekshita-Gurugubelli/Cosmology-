const User = require("../models/User");

// SIGNUP
const signupUser = async (req, res) => {

  try {

    const { username, email, password } = req.body;

    // Email validation
    if (!email.includes("@")) {
      return res.status(400).json({
        message: "Email must contain @"
      });
    }

    // Password validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must contain uppercase, lowercase, number, special symbol and minimum 8 characters."
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    // Create user
    const user = new User({
      username,
      email,
      password
    });

    await user.save();

    res.status(201).json({
      message: "Signup Successful"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// LOGIN
const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email.includes("@")) {
      return res.status(400).json({
        message: "Email must contain @"
      });
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must contain uppercase, lowercase, number, special symbol and minimum 8 characters."
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        message: "Wrong password"
      });
    }

    res.status(200).json({
      message: "Login Successful"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

module.exports = {
  signupUser,
  loginUser
};