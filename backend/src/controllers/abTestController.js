const ABTest = require('../models/ABTest');
const Analytics = require('../models/Analytics');
const { cache } = require('../utils/redis');

// Track A/B test conversion
exports.trackConversion = async (req, res, next) => {
  try {
    const { testName, variant, action, userId, sessionId, metadata } = req.body;

    // Create analytics event
    const analyticsEvent = await Analytics.create({
      eventType: 'ab_test_conversion',
      userId: userId || null,
      sessionId,
      variant,
      metadata: {
        testName,
        action,
        ...metadata
      }
    });

    // Update A/B test results
    const abTest = await ABTest.findOne({ testName });
    if (abTest) {
      const variantResult = abTest.results.variantResults.find(v => v.variantName === variant);
      if (variantResult) {
        variantResult.conversions += 1;
        variantResult.conversionRate = (variantResult.conversions / variantResult.participants) * 100;
      }
      await abTest.save();
    }

    res.json({
      success: true,
      data: { eventId: analyticsEvent._id },
      message: 'Conversion tracked successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get A/B test variant for user
exports.getVariant = async (req, res, next) => {
  try {
    const { testName, userId } = req.query;

    const cacheKey = `abtest:${testName}:${userId}`;
    const cachedVariant = await cache.get(cacheKey);
    
    if (cachedVariant) {
      return res.json({
        success: true,
        data: { variant: cachedVariant },
        message: 'Variant retrieved from cache'
      });
    }

    const abTest = await ABTest.findOne({ 
      testName, 
      status: 'running' 
    });

    if (!abTest) {
      return res.status(404).json({
        success: false,
        error: 'A/B test not found or not running'
      });
    }

    // Simple variant assignment based on user ID hash
    const hash = userId ? userId.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0) : Math.random();

    const random = Math.abs(hash) / Math.pow(2, 31);
    let cumulativeWeight = 0;
    let selectedVariant = abTest.variants[0].name;

    for (const variant of abTest.variants) {
      cumulativeWeight += variant.weight;
      if (random <= cumulativeWeight) {
        selectedVariant = variant.name;
        break;
      }
    }

    // Cache variant assignment for 24 hours
    await cache.set(cacheKey, selectedVariant, 86400);

    res.json({
      success: true,
      data: { variant: selectedVariant },
      message: 'Variant assigned successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get A/B test results (admin only)
exports.getResults = async (req, res, next) => {
  try {
    const { testName } = req.params;

    const abTest = await ABTest.findOne({ testName });
    
    if (!abTest) {
      return res.status(404).json({
        success: false,
        error: 'A/B test not found'
      });
    }

    res.json({
      success: true,
      data: abTest,
      message: 'A/B test results retrieved successfully'
    });
  } catch (error) {
    next(error);
  }
};