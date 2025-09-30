const Newsletter = require('../models/Newsletter');
const { cache } = require('../utils/redis');

// Subscribe to newsletter
exports.subscribe = async (req, res, next) => {
  try {
    const { email, firstName, lastName, interests } = req.body;

    // Check if already subscribed
    const existingSubscriber = await Newsletter.findOne({ email: email.toLowerCase() });
    
    if (existingSubscriber) {
      if (existingSubscriber.status === 'active') {
        return res.status(400).json({
          success: false,
          error: 'Email is already subscribed to our newsletter'
        });
      } else {
        // Reactivate subscription
        existingSubscriber.status = 'active';
        existingSubscriber.firstName = firstName;
        existingSubscriber.lastName = lastName;
        existingSubscriber.interests = interests;
        await existingSubscriber.save();
        
        return res.json({
          success: true,
          data: { subscriber: existingSubscriber },
          message: 'Newsletter subscription reactivated successfully'
        });
      }
    }

    // Create new subscription
    const subscriber = await Newsletter.create({
      email: email.toLowerCase(),
      firstName,
      lastName,
      interests: interests || []
    });

    // Clear newsletter cache
    await cache.del('newsletter:stats');

    res.status(201).json({
      success: true,
      data: { subscriber },
      message: 'Successfully subscribed to newsletter! Check your email for confirmation.'
    });
  } catch (error) {
    next(error);
  }
};

// Unsubscribe from newsletter
exports.unsubscribe = async (req, res, next) => {
  try {
    const { email } = req.body;

    const subscriber = await Newsletter.findOne({ email: email.toLowerCase() });
    
    if (!subscriber) {
      return res.status(404).json({
        success: false,
        error: 'Email not found in our newsletter list'
      });
    }

    subscriber.status = 'unsubscribed';
    subscriber.unsubscribedAt = new Date();
    await subscriber.save();

    // Clear newsletter cache
    await cache.del('newsletter:stats');

    res.json({
      success: true,
      message: 'Successfully unsubscribed from newsletter'
    });
  } catch (error) {
    next(error);
  }
};

// Get newsletter stats (admin only)
exports.getStats = async (req, res, next) => {
  try {
    const cacheKey = 'newsletter:stats';
    const cachedStats = await cache.get(cacheKey);
    
    if (cachedStats) {
      return res.json({
        success: true,
        data: cachedStats,
        message: 'Newsletter stats retrieved from cache'
      });
    }

    const stats = await Newsletter.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalSubscribers = await Newsletter.countDocuments({ status: 'active' });
    const totalUnsubscribed = await Newsletter.countDocuments({ status: 'unsubscribed' });

    const result = {
      totalSubscribers,
      totalUnsubscribed,
      breakdown: stats.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, {})
    };

    // Cache for 1 hour
    await cache.set(cacheKey, result, 3600);

    res.json({
      success: true,
      data: result,
      message: 'Newsletter stats retrieved successfully'
    });
  } catch (error) {
    next(error);
  }
};