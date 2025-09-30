const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters'],
    index: true
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    index: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  shortDescription: {
    type: String,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative'],
    index: true
  },
  originalPrice: {
    type: Number,
    min: [0, 'Original price cannot be negative']
  },
  images: [{
    url: { type: String, required: true },
    alt: String,
    cloudinaryId: String,
    isPrimary: { type: Boolean, default: false }
  }],
  stock: {
    type: Number,
    required: [true, 'Stock quantity is required'],
    min: [0, 'Stock cannot be negative'],
    index: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['bottles', 'accessories', 'replacement-parts', 'bundles'],
    index: true
  },
  subcategory: {
    type: String,
    trim: true
  },
  features: [{
    type: String,
    trim: true
  }],
  specifications: {
    dimensions: {
      height: Number,
      diameter: Number,
      volume: Number,
      weight: Number
    },
    materials: [String],
    colors: [String],
    capacity: Number,
    temperatureRetention: Number,
    warranty: String
  },
  tags: [String],
  // A/B testing fields
  abTestVariants: {
    headline: {
      type: String,
      enum: ['A', 'B'],
      default: 'A'
    },
    description: {
      type: String,
      enum: ['A', 'B'],
      default: 'A'
    },
    pricing: {
      type: String,
      enum: ['standard', 'discount'],
      default: 'standard'
    }
  },
  // Performance tracking
  analytics: {
    views: { type: Number, default: 0 },
    clicks: { type: Number, default: 0 },
    conversions: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    lastViewed: Date,
    popularScore: { type: Number, default: 0 }
  },
  // SEO
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  // Status
  status: {
    type: String,
    enum: ['active', 'inactive', 'draft', 'discontinued'],
    default: 'active',
    index: true
  },
  // Inventory
  inventory: {
    sku: { type: String, unique: true, sparse: true },
    barcode: String,
    supplier: String,
    cost: Number,
    margin: Number,
    reorderPoint: { type: Number, default: 10 },
    reorderQuantity: { type: Number, default: 50 }
  },
  // Shipping
  shipping: {
    weight: Number,
    dimensions: {
      length: Number,
      width: Number,
      height: Number
    },
    freeShipping: { type: Boolean, default: false },
    shippingClass: String
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Compound indexes for better query performance
productSchema.index({ category: 1, price: -1 });
productSchema.index({ stock: -1, category: 1 });
productSchema.index({ 'analytics.views': -1 });
productSchema.index({ 'analytics.popularScore': -1 });
productSchema.index({ status: 1, category: 1 });
productSchema.index({ tags: 1 });

// Virtual for dynamic conversion rate calculation
productSchema.virtual('dynamicConversionRate').get(function() {
  return this.analytics.views > 0 
    ? ((this.analytics.conversions / this.analytics.views) * 100).toFixed(2) 
    : 0;
});

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
  if (this.originalPrice && this.originalPrice > this.price) {
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }
  return 0;
});

// Virtual for stock status
productSchema.virtual('stockStatus').get(function() {
  if (this.stock === 0) return 'out-of-stock';
  if (this.stock <= this.inventory.reorderPoint) return 'low-stock';
  return 'in-stock';
});

// Pre-save middleware to generate slug
productSchema.pre('save', function(next) {
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

// Pre-save middleware to update analytics
productSchema.pre('save', function(next) {
  if (this.isModified('analytics.views') || this.isModified('analytics.conversions')) {
    this.analytics.conversionRate = this.analytics.views > 0 
      ? (this.analytics.conversions / this.analytics.views) * 100 
      : 0;
    
    // Calculate popular score based on views, conversions, and ratings
    this.analytics.popularScore = 
      (this.analytics.views * 0.3) + 
      (this.analytics.conversions * 2) + 
      (this.analytics.averageRating * 10);
  }
  next();
});

// Instance method to increment views
productSchema.methods.incrementViews = function() {
  this.analytics.views += 1;
  this.analytics.lastViewed = new Date();
  return this.save();
};

// Instance method to increment conversions
productSchema.methods.incrementConversions = function() {
  this.analytics.conversions += 1;
  return this.save();
};

// Static method to get popular products
productSchema.statics.getPopularProducts = function(limit = 10) {
  return this.find({ status: 'active' })
    .sort({ 'analytics.popularScore': -1 })
    .limit(limit)
    .select('name price images analytics');
};

// Static method to get products by category
productSchema.statics.getByCategory = function(category, limit = 20, skip = 0) {
  return this.find({ 
    category, 
    status: 'active',
    stock: { $gt: 0 }
  })
  .sort({ 'analytics.popularScore': -1 })
  .skip(skip)
  .limit(limit);
};

// Static method to search products
productSchema.statics.searchProducts = function(query, options = {}) {
  const { category, minPrice, maxPrice, limit = 20, skip = 0 } = options;
  
  const searchQuery = {
    status: 'active',
    $or: [
      { name: { $regex: query, $options: 'i' } },
      { description: { $regex: query, $options: 'i' } },
      { tags: { $in: [new RegExp(query, 'i')] } }
    ]
  };

  if (category) searchQuery.category = category;
  if (minPrice !== undefined) searchQuery.price = { ...searchQuery.price, $gte: minPrice };
  if (maxPrice !== undefined) searchQuery.price = { ...searchQuery.price, $lte: maxPrice };

  return this.find(searchQuery)
    .sort({ 'analytics.popularScore': -1 })
    .skip(skip)
    .limit(limit);
};

// Static method to update analytics
productSchema.statics.updateAnalytics = async function() {
  const pipeline = [
    {
      $group: {
        _id: null,
        totalViews: { $sum: '$analytics.views' },
        totalConversions: { $sum: '$analytics.conversions' },
        averageConversionRate: { $avg: '$analytics.conversionRate' }
      }
    }
  ];

  const stats = await this.aggregate(pipeline);
  console.log('Product Analytics Updated:', stats[0]);
  return stats[0];
};

module.exports = mongoose.model('Product', productSchema);