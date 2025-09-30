const mongoose = require('mongoose');

const abTestSchema = new mongoose.Schema({
  testName: {
    type: String,
    required: [true, 'Test name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Test description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  variants: [{
    name: { type: String, required: true },
    weight: { type: Number, required: true, min: 0, max: 1 },
    config: mongoose.Schema.Types.Mixed
  }],
  status: {
    type: String,
    enum: ['draft', 'running', 'paused', 'completed'],
    default: 'draft'
  },
  startDate: Date,
  endDate: Date,
  targetAudience: {
    type: String,
    enum: ['all', 'new-users', 'returning-users', 'specific-segment'],
    default: 'all'
  },
  metrics: {
    primaryMetric: { type: String, required: true },
    secondaryMetrics: [String],
    minimumDetectableEffect: { type: Number, default: 0.05 },
    statisticalSignificance: { type: Number, default: 0.95 }
  },
  results: {
    totalParticipants: { type: Number, default: 0 },
    variantResults: [{
      variantName: String,
      participants: Number,
      conversions: Number,
      conversionRate: Number,
      confidence: Number,
      isWinner: Boolean
    }],
    statisticalSignificance: Number,
    confidenceLevel: Number,
    winner: String,
    completedAt: Date
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

abTestSchema.index({ testName: 1 });
abTestSchema.index({ status: 1 });
abTestSchema.index({ startDate: 1, endDate: 1 });

module.exports = mongoose.model('ABTest', abTestSchema);
