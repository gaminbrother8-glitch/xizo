const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Captain = require('../models/Captain');

const router = express.Router();

// User Registration
router.post('/user/register', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    const user = new User({ name, email, phone, password });
    await user.save();
    res.status(201).json({ message: '✅ User registered', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// User Login
router.post('/user/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid password' });

    const token = jwt.sign({ id: user._id, role: 'user' }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '7d' });
    res.json({ message: '✅ Login successful', token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Captain Registration
router.post('/captain/register', async (req, res) => {
  try {
    const { name, email, phone, password, vehicleNumber, vehicleType } = req.body;
    const captain = new Captain({ name, email, phone, password, vehicleNumber, vehicleType });
    await captain.save();
    res.status(201).json({ message: '✅ Captain registered', captain });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Captain Login
router.post('/captain/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const captain = await Captain.findOne({ email });
    if (!captain) return res.status(404).json({ error: 'Captain not found' });

    const isMatch = await captain.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: 'Invalid password' });

    const token = jwt.sign({ id: captain._id, role: 'captain' }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '7d' });
    res.json({ message: '✅ Login successful', token, captain });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
