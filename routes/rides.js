const express = require('express');
const Ride = require('../models/Ride');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Request a Ride
router.post('/request', authMiddleware, async (req, res) => {
  try {
    const { pickupLocation, dropLocation, vehicleType } = req.body;
    const ride = new Ride({
      rideId: 'XZ' + Date.now(),
      userId: req.user.id,
      pickupLocation,
      dropLocation,
      vehicleType,
      status: 'searching',
    });
    await ride.save();
    res.status(201).json({ message: '✅ Ride requested', ride });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get All Rides
router.get('/', async (req, res) => {
  try {
    const rides = await Ride.find().populate('userId').populate('captainId');
    res.json(rides);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Live Rides
router.get('/live', async (req, res) => {
  try {
    const liveRides = await Ride.find({ status: { $in: ['searching', 'accepted', 'ongoing'] } }).populate('userId').populate('captainId');
    res.json(liveRides);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Accept Ride (Captain)
router.put('/:id/accept', authMiddleware, async (req, res) => {
  try {
    const ride = await Ride.findByIdAndUpdate(req.params.id, { captainId: req.user.id, status: 'accepted' }, { new: true });
    res.json({ message: '✅ Ride accepted', ride });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Complete Ride
router.put('/:id/complete', authMiddleware, async (req, res) => {
  try {
    const { fare, rating, feedback } = req.body;
    const ride = await Ride.findByIdAndUpdate(
      req.params.id,
      { status: 'completed', fare, rating, feedback, completedAt: new Date() },
      { new: true }
    );
    res.json({ message: '✅ Ride completed', ride });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cancel Ride
router.put('/:id/cancel', authMiddleware, async (req, res) => {
  try {
    const ride = await Ride.findByIdAndUpdate(req.params.id, { status: 'cancelled' }, { new: true });
    res.json({ message: '✅ Ride cancelled', ride });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
