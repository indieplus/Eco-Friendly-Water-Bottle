const Product = require('../models/Product');
const { cache } = require('../utils/redis');

// Get all products with caching
exports.getProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, category, search, sortBy = 'popularScore', sortOrder = 'desc' } = req.query;
    const skip = (page - 1) * limit;

    // Create cache key
    const cacheKey = `products:${page}:${limit}:${category || 'all'}:${search || 'none'}:${sortBy}:${sortOrder}`;
    
    // Try to get from cache first
    const cachedProducts = await cache.get(cacheKey);
    if (cachedProducts) {
      return res.json({
        success: true,
        data: cachedProducts,
        message: 'Products retrieved from cache'
      });
    }

    let query = { status: 'active' };
    let sort = {};

    // Apply filters
    if (category) {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Apply sorting
    switch (sortBy) {
      case 'price':
        sort.price = sortOrder === 'desc' ? -1 : 1;
        break;
      case 'name':
        sort.name = sortOrder === 'desc' ? -1 : 1;
        break;
      case 'created':
        sort.createdAt = sortOrder === 'desc' ? -1 : 1;
        break;
      default:
        sort['analytics.popularScore'] = sortOrder === 'desc' ? -1 : 1;
    }

    const products = await Product.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .select('-analytics.views -analytics.clicks');

    const total = await Product.countDocuments(query);

    const result = {
      products,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    };

    // Cache the result for 5 minutes
    await cache.set(cacheKey, result, 300);

    res.json({
      success: true,
      data: result,
      message: 'Products retrieved successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get single product
exports.getProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Try cache first
    const cacheKey = `product:${id}`;
    const cachedProduct = await cache.get(cacheKey);
    
    if (cachedProduct) {
      // Increment views even for cached products
      await Product.findByIdAndUpdate(id, { $inc: { 'analytics.views': 1 } });
      
      return res.json({
        success: true,
        data: cachedProduct,
        message: 'Product retrieved from cache'
      });
    }

    const product = await Product.findById(id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    // Increment views
    await product.incrementViews();

    // Cache for 10 minutes
    await cache.set(cacheKey, product, 600);

    res.json({
      success: true,
      data: product,
      message: 'Product retrieved successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get popular products
exports.getPopularProducts = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;

    const cacheKey = `popular-products:${limit}`;
    const cachedProducts = await cache.get(cacheKey);
    
    if (cachedProducts) {
      return res.json({
        success: true,
        data: cachedProducts,
        message: 'Popular products retrieved from cache'
      });
    }

    const products = await Product.getPopularProducts(parseInt(limit));

    // Cache for 15 minutes
    await cache.set(cacheKey, products, 900);

    res.json({
      success: true,
      data: products,
      message: 'Popular products retrieved successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Search products
exports.searchProducts = async (req, res, next) => {
  try {
    const { q, category, minPrice, maxPrice, page = 1, limit = 20 } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        error: 'Search query is required'
      });
    }

    const skip = (page - 1) * limit;
    const options = { category, minPrice, maxPrice, limit: parseInt(limit), skip };

    const products = await Product.searchProducts(q, options);
    const total = await Product.countDocuments({
      status: 'active',
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } }
      ]
    });

    res.json({
      success: true,
      data: {
        products,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          totalPages: Math.ceil(total / limit),
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        },
        query: q
      },
      message: 'Search completed successfully'
    });
  } catch (error) {
    next(error);
  }
};