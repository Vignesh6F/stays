const Booking = require('../models/Booking');
const Room = require('../models/Room');

// @desc    Get all bookings (admin sees all, user sees their own)
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res) => {
  try {
    let bookings;
    if (req.user.role === 'admin') {
      bookings = await Booking.find()
        .populate('room')
        .populate('user', 'name email');
    } else {
      bookings = await Booking.find({ user: req.user._id })
        .populate('room');
    }
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  const { room, date, startTime, endTime } = req.body;

  if (!room || !date || !startTime || !endTime) {
    return res.status(400).json({ message: 'All booking fields are required' });
  }

  try {
    // Check if room exists
    const roomExists = await Room.findById(room);
    if (!roomExists) {
      return res.status(404).json({ message: 'Room not found' });
    }

    // Time validation (startTime should be before endTime)
    if (startTime >= endTime) {
      return res.status(400).json({ message: 'Start time must be strictly before end time' });
    }

    // Check for room booking collision
    // Overlapping logic: (requestedStartTime < existingEndTime) AND (existingStartTime < requestedEndTime)
    const collidingBookings = await Booking.find({
      room,
      date,
      status: 'confirmed',
      startTime: { $lt: endTime },
      endTime: { $gt: startTime },
    });

    if (collidingBookings.length > 0) {
      return res.status(400).json({
        message: 'Collision detected: The room is already booked during this time slot.',
        conflicts: collidingBookings.map(b => ({
          startTime: b.startTime,
          endTime: b.endTime,
        })),
      });
    }

    // Create booking
    const booking = await Booking.create({
      room,
      user: req.user._id,
      date,
      startTime,
      endTime,
      status: 'confirmed',
    });

    const populatedBooking = await Booking.findById(booking._id).populate('room');
    res.status(201).json(populatedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if booking belongs to user or is admin
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBookings,
  createBooking,
  cancelBooking,
};
