const mongoose = require('mongoose');

const newsletterSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  interests: [{
    type: String,
    enum: ['sustainability', 'new-products', 'discounts', 'lifestyle']
  }],
  status: {
    type: String,
    enum: ['active', 'unsubscribed', 'bounced'],
    default: 'active'
  },
  source: {
    type: String,
    enum: ['website', 'social-media', 'referral', 'other'],
    default: 'website'
  },
  preferences: {
    frequency: {
      type: String,
      enum: ['weekly', 'monthly', 'quarterly'],
      default: 'weekly'
    },
    format: {
      type: String,
      enum: ['html', 'text'],
      default: 'html'
    }
  },
  analytics: {
    emailsSent: { type: Number, default: 0 },
    emailsOpened: { type: Number, default: 0 },
    linksClicked: { type: Number, default: 0 },
    lastEmailSent: Date,
    lastEmailOpened: Date
  },
  verificationToken: String,
  verified: { type: Boolean, default: false },
  verifiedAt: Date,
  unsubscribeToken: String,
  unsubscribedAt: Date
}, {
  timestamps: true
});

newsletterSchema.index({ email: 1 });
newsletterSchema.index({ status: 1 });
newsletterSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Newsletter', newsletterSchema);
