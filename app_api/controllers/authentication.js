const mongoose = require('mongoose');
const User = require('../models/user');

const register = async (req, res) => {
  try {
    if (!req.body.email || !req.body.password || !req.body.name) {
      return res.status(400).json({ message: 'Please fill all the fields' });
    }

    const user = new User({
      name: req.body.name,
      email: req.body.email
    });

    user.setPassword(req.body.password);

    await user.save();

    const token = user.generatejwt();

    return res.status(200).json({
      token
    });

  } catch (err) {
    console.log("REGISTER ERROR:", err);

    if (err.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }

    return res.status(400).json({
      message: err.message
    });
  }
};

const login = async (req, res) => {
  console.log("LOGIN HIT");
  console.log("BODY:", req.body);
  return res.status(200).json({
    message: 'Login not successful, please try again'
  });
};

const authenticateJWT = (req, res, next) => {
  next();
};

module.exports = {
  register,
  login,
  authenticateJWT
};