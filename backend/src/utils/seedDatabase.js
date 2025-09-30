const User = require('../models/User');
const Product = require('../models/Product');
const Newsletter = require('../models/Newsletter');

const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding database...');

    // Check if data already exists
    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments();

    if (userCount > 0 || productCount > 0) {
      console.log('✅ Database already seeded');
      return;
    }

    // Create admin user
    const adminUser = await User.create({
      email: 'admin@ecobottle.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      emailVerified: true
    });

    console.log('✅ Admin user created');

    // Create sample products
    const products = [
      {
        name: 'EcoClassic Pro',
        description: 'Premium eco-friendly water bottle with advanced insulation technology. Perfect for daily use with 12-hour temperature retention.',
        shortDescription: 'Premium eco-friendly water bottle with 12-hour temperature retention.',
        price: 29.99,
        originalPrice: 39.99,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500',
            alt: 'EcoClassic Pro Water Bottle',
            isPrimary: true
          }
        ],
        stock: 100,
        category: 'bottles',
        features: ['12hr Temperature Retention', 'Leak-Proof Design', 'BPA-Free Materials'],
        specifications: {
          dimensions: { height: 25, diameter: 7, volume: 500, weight: 350 },
          materials: ['Stainless Steel', 'Silicone'],
          colors: ['Green', 'Blue', 'Gray'],
          capacity: 500,
          temperatureRetention: 12,
          warranty: '2 years'
        },
        tags: ['eco-friendly', 'stainless-steel', 'insulated'],
        inventory: {
          sku: 'ECP-500-GRN',
          cost: 15.00,
          margin: 0.5,
          reorderPoint: 10,
          reorderQuantity: 50
        }
      },
      {
        name: 'EcoSport Ultra',
        description: 'High-performance sports water bottle designed for athletes. Features shock-resistant design and 24-hour temperature retention.',
        shortDescription: 'High-performance sports bottle with 24-hour temperature retention.',
        price: 39.99,
        originalPrice: 49.99,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
            alt: 'EcoSport Ultra Water Bottle',
            isPrimary: true
          }
        ],
        stock: 75,
        category: 'bottles',
        features: ['24hr Temperature Retention', 'Shock-Resistant', 'Quick-Fill Cap'],
        specifications: {
          dimensions: { height: 30, diameter: 8, volume: 750, weight: 450 },
          materials: ['Titanium', 'Rubber'],
          colors: ['Black', 'White', 'Red'],
          capacity: 750,
          temperatureRetention: 24,
          warranty: '3 years'
        },
        tags: ['sports', 'titanium', 'athletic'],
        inventory: {
          sku: 'ESU-750-BLK',
          cost: 20.00,
          margin: 0.5,
          reorderPoint: 15,
          reorderQuantity: 30
        }
      },
      {
        name: 'EcoMini Compact',
        description: 'Compact and lightweight water bottle perfect for on-the-go. Fits in any bag and maintains temperature for 8 hours.',
        shortDescription: 'Compact bottle perfect for on-the-go with 8-hour temperature retention.',
        price: 19.99,
        originalPrice: 24.99,
        images: [
          {
            url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
            alt: 'EcoMini Compact Water Bottle',
            isPrimary: true
          }
        ],
        stock: 150,
        category: 'bottles',
        features: ['8hr Temperature Retention', 'Lightweight Design', 'Portable'],
        specifications: {
          dimensions: { height: 20, diameter: 6, volume: 350, weight: 200 },
          materials: ['Aluminum', 'Plastic'],
          colors: ['Pink', 'Purple', 'Yellow'],
          capacity: 350,
          temperatureRetention: 8,
          warranty: '1 year'
        },
        tags: ['compact', 'lightweight', 'portable'],
        inventory: {
          sku: 'EMC-350-PNK',
          cost: 8.00,
          margin: 0.6,
          reorderPoint: 20,
          reorderQuantity: 100
        }
      }
    ];

    await Product.insertMany(products);
    console.log('✅ Sample products created');

    // Create sample newsletter subscribers
    const newsletterSubscribers = [
      {
        email: 'sarah.johnson@example.com',
        firstName: 'Sarah',
        lastName: 'Johnson',
        interests: ['sustainability', 'new-products'],
        verified: true
      },
      {
        email: 'mike.chen@example.com',
        firstName: 'Mike',
        lastName: 'Chen',
        interests: ['discounts', 'lifestyle'],
        verified: true
      },
      {
        email: 'emily.rodriguez@example.com',
        firstName: 'Emily',
        lastName: 'Rodriguez',
        interests: ['sustainability', 'lifestyle'],
        verified: true
      }
    ];

    await Newsletter.insertMany(newsletterSubscribers);
    console.log('✅ Sample newsletter subscribers created');

    console.log('🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Database seeding failed:', error);
    throw error;
  }
};

module.exports = { seedDatabase };