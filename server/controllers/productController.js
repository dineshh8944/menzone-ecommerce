const Product = require('../models/Product');

// @desc    Get all products (with optional category filter & search)
// @route   GET /api/products
const getProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    let filter = {};

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Seed sample products (for development)
// @route   POST /api/products/seed
const seedProducts = async (req, res) => {
  try {
    await Product.deleteMany({});

    const sampleProducts = [
      // Gym Products
      {
        name: 'Pro Gym Tank Top',
        description: 'Breathable and lightweight gym tank top for intense workouts.',
        price: 899,
        category: 'gym',
        image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400',
        stock: 50,
        rating: 4.5,
      },
      {
        name: 'Compression Training Shorts',
        description: 'High-performance compression shorts for gym and running.',
        price: 1299,
        category: 'gym',
        image: 'https://images.unsplash.com/photo-1576633587382-13ddf37b1fc1?w=400',
        stock: 40,
        rating: 4.3,
      },
      {
        name: 'Adjustable Dumbbell Set',
        description: '5kg to 30kg adjustable dumbbells. Perfect for home gym.',
        price: 4999,
        category: 'gym',
        image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400',
        stock: 15,
        rating: 4.7,
      },
      {
        name: 'Gym Gloves Pro',
        description: 'Anti-slip gym gloves with wrist support for heavy lifting.',
        price: 599,
        category: 'gym',
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400',
        stock: 60,
        rating: 4.2,
      },
      {
        name: 'Resistance Band Set',
        description: 'Set of 5 resistance bands for full body workout at home.',
        price: 799,
        category: 'gym',
        image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400',
        stock: 35,
        rating: 4.4,
      },
      // Football Products
      {
        name: 'Football Jersey - Home Kit',
        description: 'Official style football jersey. Lightweight and moisture-wicking.',
        price: 1499,
        category: 'football',
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400',
        stock: 30,
        rating: 4.6,
      },
      {
        name: 'Football Boots - Turf',
        description: 'High-grip turf football boots for outdoor pitches.',
        price: 2999,
        category: 'football',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        stock: 20,
        rating: 4.5,
      },
      {
        name: 'Professional Match Football',
        description: 'Size 5 FIFA quality match football. Durable and weather resistant.',
        price: 1199,
        category: 'football',
        image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=400',
        stock: 45,
        rating: 4.8,
      },
      {
        name: 'Shin Guards - Pro Series',
        description: 'Lightweight EVA foam shin guards with ankle protection.',
        price: 499,
        category: 'football',
        image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400',
        stock: 55,
        rating: 4.1,
      },
      // Essentials
      {
        name: 'Men\'s Boxers - 3 Pack',
        description: 'Comfortable cotton-blend boxers. Available in S, M, L, XL.',
        price: 699,
        category: 'essentials',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
        stock: 100,
        rating: 4.3,
      },
      {
        name: 'Crew Neck Sports Tee',
        description: 'Classic crew neck tee for everyday wear. 100% cotton.',
        price: 499,
        category: 'essentials',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        stock: 80,
        rating: 4.0,
      },
      {
        name: 'Condoms - Extra Safe 12 Pack',
        description: 'Ultra-thin, extra safe protection. Dermatologically tested.',
        price: 299,
        category: 'essentials',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
        stock: 200,
        rating: 4.5,
      },
    ];

    await Product.insertMany(sampleProducts);
    res.json({ message: `✅ ${sampleProducts.length} products seeded successfully!` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProducts, getProductById, seedProducts };
