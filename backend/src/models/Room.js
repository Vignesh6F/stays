const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a room name'],
    unique: true,
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a room description'],
    trim: true,
  },
  capacity: {
    type: Number,
    required: [true, 'Please provide the room capacity'],
    min: [1, 'Capacity must be at least 1'],
  },
  amenities: {
    type: [String],
    default: [],
  },
  location: {
    type: String,
    required: [true, 'Please provide the room location/floor'],
    trim: true,
  },
  pricePerHour: {
    type: Number,
    required: [true, 'Please provide the hourly price'],
    min: [0, 'Price cannot be negative'],
    default: 0,
  },
  image: {
    type: String,
    default: '',
  },
  category: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Room', roomSchema);
