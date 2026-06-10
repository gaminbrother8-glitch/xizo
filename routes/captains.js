const express = require('express');
const Captain = require('../models/Captain');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get All Online Captains
router.get('/online', async (req, res) => {
  try {
    const captains = await Captain.find({ isOnline: true });
    res.json(captains);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Captain Profile
router.get('/:id', async (req, res) => {
  try {
    const captain = await Captain.findById(req.params.id);
    res.json(captain);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Captain Location
router.put('/:id/location', authMiddleware, async (req, res) => {
  try {
    const { latitude, longitude } = req.body;
    const captain = await Captain.findByIdAndUpdate(
      req.params.id,
      { currentLocation: { latitude, longitude } },
      { new: true }
    );
    res.json({ message: '✅ Location updated', captain });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle Online Status
router.put('/:id/toggle-status', authMiddleware, async (req, res) => {
  try {
    const captain = await Captain.findById(req.params.id);
    captain.isOnline = !captain.isOnline;
    await captain.save();
    res.json({ message: `✅ Captain is now ${captain.isOnline ? 'online' : 'offline'}`, captain });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
