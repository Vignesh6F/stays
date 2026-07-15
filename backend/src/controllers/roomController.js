const Room = require('../models/Room');

// @desc    Get all rooms (filtered/searched)
// @route   GET /api/rooms
// @access  Public
const getRooms = async (req, res) => {
  try {
    const { search, capacity, amenities, category } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    if (capacity) {
      query.capacity = { $gte: Number(capacity) };
    }

    if (amenities) {
      // amenities comes as comma-separated or array
      const amenitiesList = Array.isArray(amenities)
        ? amenities
        : amenities.split(',').map(a => a.trim());
      if (amenitiesList.length > 0) {
        query.amenities = { $all: amenitiesList };
      }
    }

    const rooms = await Room.find(query);
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single room
// @route   GET /api/rooms/:id
// @access  Public
const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }
    res.json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new room
// @route   POST /api/rooms
// @access  Private/Admin
const createRoom = async (req, res) => {
  const { name, description, capacity, amenities, location, pricePerHour, image, category } = req.body;

  try {
    const roomExists = await Room.findOne({ name });
    if (roomExists) {
      return res.status(400).json({ message: 'Room with this name already exists' });
    }

    const room = await Room.create({
      name,
      description,
      capacity,
      amenities: amenities || [],
      location,
      pricePerHour: pricePerHour || 0,
      image: image || '',
      category: category || '',
    });

    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
const updateRoom = async (req, res) => {
  const { name, description, capacity, amenities, location, pricePerHour, image } = req.body;

  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    room.name = name || room.name;
    room.description = description || room.description;
    room.capacity = capacity || room.capacity;
    room.amenities = amenities || room.amenities;
    room.location = location || room.location;
    room.pricePerHour = pricePerHour !== undefined ? pricePerHour : room.pricePerHour;
    room.image = image !== undefined ? image : room.image;
    room.category = category !== undefined ? category : room.category;

    const updatedRoom = await room.save();
    res.json(updatedRoom);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    await Room.deleteOne({ _id: req.params.id });
    res.json({ message: 'Room removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
};
