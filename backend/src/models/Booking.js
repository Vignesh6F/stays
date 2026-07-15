const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: [true, 'Booking must be associated with a room'],
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Booking must belong to a user'],
  },
  date: {
    type: String, // format YYYY-MM-DD
    required: [true, 'Please provide a booking date'],
  },
  startTime: {
    type: String, // format HH:MM
    required: [true, 'Please provide a start time'],
  },
  endTime: {
    type: String, // format HH:MM
    required: [true, 'Please provide an end time'],
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled'],
    default: 'confirmed',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Booking', bookingSchema);
