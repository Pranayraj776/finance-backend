const User = require('../models/userModel');

exports.createUser = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    // validation
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    const user = await User.create({ name, email, role });

    res.status(201).json({
      message: 'User created successfully',
      user
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error creating user',
      error: error.message
    });
  }
};

// Get all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      count: users.length,
      users
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error fetching users',
      error: error.message
    });
  }
};