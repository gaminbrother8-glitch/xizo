const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
  rideId: { type: String, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  captainId: { type: mongoose.Schema.Types.ObjectId, ref: 'Captain' },
  pickupLocation: {
    address: String,
    latitude: Number,
    longitude: Number,
  },
  dropLocation: {
    address: String,
    latitude: Number,
    longitude: Number,
  },
  vehicleType: { type: String, enum: ['economy', 'premium', 'bike'], required: true },
  status: { type: String, enum: ['searching', 'accepted', 'ongoing', 'completed', 'cancelled'], default: 'searching' },
  fare: { type: Number },
  distance: { type: Number },
  duration: { type: Number },
  rating: { type: Number },
  feedback: { type: String },
  createdAt: { type: Date, default: Date.now },
  completedAt: { type: Date },
});

module.exports = mongoose.model('Ride', rideSchema);
