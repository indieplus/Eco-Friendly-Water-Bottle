const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  eventType: {
    type: String,
    required: [true, 'Event type is required'],
    enum: ['page_view', 'product_view', 'add_to_cart', 'purchase', 'newsletter_signup', 'ab_test_conversion']
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    sparse: true
  },
  sessionId: {
    type: String,
    required: [true, 'Session ID is required']
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    sparse: true
  },
  abTestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ABTest',
    sparse: true
  },
  variant: String,
  metadata: {
    page: String,
    referrer: String,
    userAgent: String,
    ip: String,
    country: String,
    city: String,
    device: String,
    browser: String,
    os: String
  },
  value: Number,
  currency: String,
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: true
});

analyticsSchema.index({ eventType: 1, timestamp: -1 });
analyticsSchema.index({ userId: 1, timestamp: -1 });
analyticsSchema.index({ sessionId: 1 });
analyticsSchema.index({ productId: 1, timestamp: -1 });
analyticsSchema.index({ abTestId: 1, variant: 1 });

module.exports = mongoose.model('Analytics', analyticsSchema);
