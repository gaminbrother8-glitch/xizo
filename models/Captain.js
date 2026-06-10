const mongoose = require('mongoose');

const captainSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  vehicleNumber: { type: String, required: true },
  vehicleType: { type: String, enum: ['economy', 'premium', 'bike'], required: true },
  profilePic: { type: String },
  rating: { type: Number, default: 5 },
  totalRides: { type: Number, default: 0 },
  isOnline: { type: Boolean, default: false },
  currentLocation: {
    latitude: Number,
    longitude: Number,
  },
  earnings: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Captain', captainSchema);
