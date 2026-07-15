const mongoose = require('mongoose');
const User = require('./models/User');
const Room = require('./models/Room');
const Booking = require('./models/Booking');
const dotenv = require('dotenv');

dotenv.config();

const hotelsData = [
  // Beach Vacations
  {
    name: 'Sterling Beach Resort, Goa',
    description: 'A gorgeous beachfront resort with direct beach access, a luxurious infinity pool, and open-air seaside dining.',
    capacity: 2,
    amenities: ['AC', 'High-speed Wi-Fi', 'Swimming Pool', 'Sea View', 'Breakfast Included'],
    location: 'Calangute beach, Goa',
    pricePerHour: 120, // Price per night/stay slot
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600',
    category: 'Beach Vacations'
  },
  {
    name: 'Maldives Overwater Sanctuary',
    description: 'Premium overwater bungalow featuring private deck glass floors, personal plunge pool, and direct lagoon stairs.',
    capacity: 2,
    amenities: ['AC', 'High-speed Wi-Fi', 'Private Deck', 'Ocean Access', 'Butler Service'],
    location: 'Maafushi Island, Maldives',
    pricePerHour: 350,
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&q=80&w=600',
    category: 'Beach Vacations'
  },

  // Stay Like Royals
  {
    name: 'The LaLiT Grand Palace',
    description: 'Experience majestic heritage at the former residence of Maharaja Pratap Singh. Overlooking the Dal Lake with royal gardens.',
    capacity: 4,
    amenities: ['AC', 'High-speed Wi-Fi', 'Heritage Architecture', 'Dal Lake View', 'Dine like Royalty'],
    location: 'Gupkar Road, Srinagar, Kashmir',
    pricePerHour: 220,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600',
    category: 'Stay Like Royals'
  },
  {
    name: 'Taj Umaid Bhawan Palace',
    description: 'One of the world\'s largest private residences, blending Art Deco and traditional Rajasthani styles with pristine gardens.',
    capacity: 4,
    amenities: ['AC', 'High-speed Wi-Fi', 'Royal Suite', 'Palace Tour', 'Swimming Pool'],
    location: 'Jodhpur, Rajasthan',
    pricePerHour: 400,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=600',
    category: 'Stay Like Royals'
  },

  // Mountains Calling
  {
    name: 'Manali Wooden Chalet',
    description: 'Charming A-frame log cabin nestled among pine trees. Perfect snow views, rustic fireplace, and glass patio doors.',
    capacity: 3,
    amenities: ['Fireplace', 'AC', 'High-speed Wi-Fi', 'Patio Deck', 'Mountain View'],
    location: 'Old Manali, Himachal Pradesh',
    pricePerHour: 95,
    image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&q=80&w=600',
    category: 'Mountains Calling'
  },
  {
    name: 'Himalayan Forest Cabin',
    description: 'A cozy eco-friendly log cabin offering pure isolation and views of snowcapped peaks. Nearby hiking trails and organic garden.',
    capacity: 2,
    amenities: ['Heater', 'High-speed Wi-Fi', 'Kitchenette', 'Mountain View'],
    location: 'Kasol, Parvati Valley',
    pricePerHour: 70,
    image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=600',
    category: 'Mountains Calling'
  },

  // Weekend Getaways
  {
    name: 'Lonavala Luxury Villa',
    description: 'Private 3-bedroom villa with high ceilings, private pool, indoor games table, and lush green mountain backdrop.',
    capacity: 8,
    amenities: ['Private Pool', 'Kitchen', 'High-speed Wi-Fi', 'AC', 'Parking'],
    location: 'Khandala, Lonavala',
    pricePerHour: 180,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=600',
    category: 'Weekend Getaways'
  },
  {
    name: 'Ooty Tea-Garden Cottage',
    description: 'Charming colonial cottage surrounded by sprawling emerald tea gardens. Mist-laden morning trails and fireplace cozying.',
    capacity: 4,
    amenities: ['Fireplace', 'Tea Tour', 'High-speed Wi-Fi', 'Lawn Yard'],
    location: 'Coonoor Road, Ooty',
    pricePerHour: 85,
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600',
    category: 'Weekend Getaways'
  },

  // Indian Pilgrimages
  {
    name: 'Kedarnath Valley Retreat',
    description: 'Peaceful hotel close to the temple path, offering mountain heating, clean linens, and local vegetarian meals.',
    capacity: 3,
    amenities: ['Heater', 'Wi-Fi', 'Vegetarian Meals', 'Temple View'],
    location: 'Kedarnath Path, Uttarakhand',
    pricePerHour: 60,
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=600',
    category: 'Indian Pilgrimages'
  },
  {
    name: 'Amritsar Golden Temple Lodge',
    description: 'Modern and clean lodging situated just 500m from the Golden Temple compound. Safe family suites.',
    capacity: 5,
    amenities: ['AC', 'High-speed Wi-Fi', 'Family Rooms', '24/7 Service'],
    location: 'Town Hall, Amritsar',
    pricePerHour: 55,
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=600',
    category: 'Indian Pilgrimages'
  },

  // Party Destinations
  {
    name: 'Goa Beach Club Villa',
    description: 'Located right next to popular beach clubs. Features private DJ setup area, barbecue pit, and jacuzzi.',
    capacity: 10,
    amenities: ['Sound System', 'Jacuzzi', 'AC', 'High-speed Wi-Fi', 'Barbecue'],
    location: 'Anjuna, Goa',
    pricePerHour: 250,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600',
    category: 'Party Destinations'
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/room_booking');
    console.log('MongoDB connected for seeding hotel data...');

    // Clear existing data
    await User.deleteMany();
    await Room.deleteMany();
    await Booking.deleteMany();
    console.log('Existing users, rooms, and bookings cleared.');

    // Seed Users
    const adminUser = await User.create({
      name: 'Travel Admin',
      email: 'admin@booking.com',
      password: 'admin123',
      role: 'admin'
    });

    const standardUser = await User.create({
      name: 'Vignesh',
      email: 'user@booking.com',
      password: 'user123',
      role: 'user'
    });

    console.log('Users seeded:');
    console.log(`- Admin: email: admin@booking.com / password: admin123`);
    console.log(`- Standard User: email: user@booking.com / password: user123`);

    // Seed Rooms (now hotels/resorts)
    const seededHotels = await Room.insertMany(hotelsData);
    console.log(`${seededHotels.length} hotels/homestays seeded successfully.`);

    // Seed a couple of default bookings
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split('T')[0];

    await Booking.create({
      room: seededHotels[0]._id, // Sterling Beach Resort, Goa
      user: standardUser._id,
      date: dateStr,
      startTime: '12:00',
      endTime: '18:00',
      status: 'confirmed'
    });

    await Booking.create({
      room: seededHotels[2]._id, // The LaLiT Grand Palace
      user: standardUser._id,
      date: dateStr,
      startTime: '14:00',
      endTime: '20:00',
      status: 'confirmed'
    });

    console.log('Sample bookings seeded for tomorrow.');
    console.log('Seeding complete.');
    process.exit(0);
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  }
};

seedData();
