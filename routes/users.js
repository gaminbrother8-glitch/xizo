const express = require('express');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get User Profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update User Profile
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, phone, profilePic } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, phone, profilePic },
      { new: true }
    );
    res.json({ message: '✅ Profile updated', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add Wallet Balance
router.put('/:id/wallet', authMiddleware, async (req, res) => {
  try {
    const { amount } = req.body;
    const user = await User.findById(req.params.id);
    user.walletBalance += amount;
    await user.save();
    res.json({ message: '✅ Wallet updated', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
