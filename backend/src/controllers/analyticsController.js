const Analytics = require('../models/Analytics');
const Product = require('../models/Product');
const { cache } = require('../utils/redis');

// Track page view
exports.trackPageView = async (req, res, next) => {
  try {
    const { page, userId, sessionId, metadata } = req.body;

    await Analytics.create({
      eventType: 'page_view',
      userId: userId || null,
      sessionId,
      metadata: {
        page,
        ...metadata
      }
    });

    res.json({
      success: true,
      message: 'Page view tracked successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Track product view
exports.trackProductView = async (req, res, next) => {
  try {
    const { productId, userId, sessionId, metadata } = req.body;

    // Increment product views
    await Product.findByIdAndUpdate(productId, { 
      $inc: { 'analytics.views': 1 },
      $set: { 'analytics.lastViewed': new Date() }
    });

    await Analytics.create({
      eventType: 'product_view',
      userId: userId || null,
      sessionId,
      productId,
      metadata
    });

    res.json({
      success: true,
      message: 'Product view tracked successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get analytics dashboard data (admin only)
exports.getDashboard = async (req, res, next) => {
  try {
    const { period = '7d' } = req.query;
    
    const cacheKey = `analytics:dashboard:${period}`;
    const cachedData = await cache.get(cacheKey);
    
    if (cachedData) {
      return res.json({
        success: true,
        data: cachedData,
        message: 'Analytics data retrieved from cache'
      });
    }

    // Calculate date range
    const now = new Date();
    const days = period === '7d' ? 7 : period === '30d' ? 30 : 1;
    const startDate = new Date(now.getTime() - (days * 24 * 60 * 60 * 1000));

    // Get event counts by type
    const eventStats = await Analytics.aggregate([
      {
        $match: {
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: '$eventType',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get daily activity
    const dailyActivity = await Analytics.aggregate([
      {
        $match: {
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$timestamp' },
            month: { $month: '$timestamp' },
            day: { $dayOfMonth: '$timestamp' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 }
      }
    ]);

    // Get top products
    const topProducts = await Analytics.aggregate([
      {
        $match: {
          eventType: 'product_view',
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: '$productId',
          views: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product'
        }
      },
      {
        $unwind: '$product'
      },
      {
        $project: {
          productName: '$product.name',
          views: 1
        }
      },
      {
        $sort: { views: -1 }
      },
      {
        $limit: 10
      }
    ]);

    const result = {
      period,
      eventStats: eventStats.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, {}),
      dailyActivity,
      topProducts
    };

    // Cache for 15 minutes
    await cache.set(cacheKey, result, 900);

    res.json({
      success: true,
      data: result,
      message: 'Analytics dashboard data retrieved successfully'
    });
  } catch (error) {
    next(error);
  }
};