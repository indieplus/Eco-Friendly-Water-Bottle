const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const slowDown = require('express-slow-down');
const mongoSanitize = require('express-mongo-sanitize');
const morgan = require('morgan');
const redis = require('redis');
const cron = require('node-cron');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const newsletterRoutes = require('./routes/newsletter');
const abTestRoutes = require('./routes/abTest');
const analyticsRoutes = require('./routes/analytics');

// Import middleware
const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/requestLogger');
const performanceMonitor = require('./middleware/performanceMonitor');

// Import utilities
const { connectRedis } = require('./utils/redis');
const { seedDatabase } = require('./utils/seedDatabase');
const { cleanupExpiredSessions } = require('./utils/sessionCleanup');

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 5000;
    this.redisClient = null;
  }

  async initialize() {
    try {
      await this.setupMiddleware();
      await this.connectDatabase();
      await this.connectRedis();
      this.setupRoutes();
      this.setupErrorHandling();
      this.setupCronJobs();
      this.startServer();
    } catch (error) {
      console.error('❌ Server initialization failed:', error);
      process.exit(1);
    }
  }

  async setupMiddleware() {
    console.log('🔧 Setting up middleware...');

    // Security middleware
    this.app.use(helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          scriptSrc: ["'self'"],
          imgSrc: ["'self'", "data:", "https:"],
        },
      },
    }));

    // CORS configuration
    this.app.use(cors({
      origin: process.env.FRONTEND_URL || 'http://localhost:3000',
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    }));

    // Performance middleware
    this.app.use(compression({
      level: 6,
      threshold: 1024,
      filter: (req, res) => {
        if (req.headers['x-no-compression']) {
          return false;
        }
        return compression.filter(req, res);
      },
    }));

    // Request logging
    this.app.use(morgan('combined'));

    // Performance monitoring
    this.app.use(performanceMonitor);

    // Rate limiting - Production grade
    const limiter = rateLimit({
      windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
      max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 1000, // Limit each IP to 1000 requests per windowMs
      message: {
        error: 'Too many requests from this IP, please try again later.',
        retryAfter: Math.ceil((parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000) / 1000)
      },
      standardHeaders: true,
      legacyHeaders: false,
      handler: (req, res) => {
        res.status(429).json({
          success: false,
          error: 'Rate limit exceeded',
          retryAfter: Math.ceil((parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000) / 1000)
        });
      }
    });

    // Slow down repeated requests
    const speedLimiter = slowDown({
      windowMs: 15 * 60 * 1000, // 15 minutes
      delayAfter: 100, // Allow 100 requests per 15 minutes, then...
      delayMs: () => 500 // Begin adding 500ms of delay per request above 100
    });

    this.app.use('/api/', limiter);
    this.app.use('/api/', speedLimiter);

    // Body parsing with size limits
    this.app.use(express.json({ 
      limit: '10mb',
      verify: (req, res, buf) => {
        req.rawBody = buf;
      }
    }));
    this.app.use(express.urlencoded({ 
      extended: true, 
      limit: '10mb' 
    }));

    // Data sanitization
    this.app.use(mongoSanitize());

    // Request logging middleware
    this.app.use(requestLogger);

    console.log('✅ Middleware setup complete');
  }

  async connectDatabase() {
    try {
      const mongoUri = process.env.NODE_ENV === 'test' 
        ? process.env.MONGODB_TEST_URI 
        : process.env.MONGODB_URI;

      await mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        bufferCommands: false
      });

      console.log('✅ MongoDB connected successfully');

      // Seed database in development
      if (process.env.NODE_ENV === 'development') {
        await seedDatabase();
      }

    } catch (error) {
      console.error('❌ MongoDB connection failed:', error);
      throw error;
    }
  }

  async connectRedis() {
    try {
      this.redisClient = await connectRedis();
      console.log('✅ Redis connected successfully');
    } catch (error) {
      console.error('❌ Redis connection failed:', error);
      // Continue without Redis in development
      if (process.env.NODE_ENV === 'production') {
        throw error;
      }
    }
  }

  setupRoutes() {
    console.log('🔧 Setting up routes...');

    // Health check endpoint
    this.app.get('/api/health', (req, res) => {
      res.status(200).json({
        success: true,
        data: {
          status: 'healthy',
          timestamp: new Date().toISOString(),
          uptime: process.uptime(),
          memory: process.memoryUsage(),
          version: process.env.npm_package_version || '1.0.0',
          environment: process.env.NODE_ENV
        }
      });
    });

    // API routes
    this.app.use('/api/auth', authRoutes);
    this.app.use('/api/products', productRoutes);
    this.app.use('/api/newsletter', newsletterRoutes);
    this.app.use('/api/ab-test', abTestRoutes);
    this.app.use('/api/analytics', analyticsRoutes);

    // Prometheus metrics endpoint
    this.app.get('/api/metrics', require('./middleware/metrics').metricsHandler);

    console.log('✅ Routes setup complete');
  }

  setupErrorHandling() {
    // 404 handler
    this.app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.originalUrl
      });
    });

    // Global error handler
    this.app.use(errorHandler);
  }

  setupCronJobs() {
    // Clean up expired sessions every hour
    cron.schedule('0 * * * *', () => {
      console.log('🧹 Running session cleanup...');
      cleanupExpiredSessions();
    });

    // Update product analytics every 6 hours
    cron.schedule('0 */6 * * *', async () => {
      console.log('📊 Updating product analytics...');
      const Product = require('./models/Product');
      await Product.updateAnalytics();
    });
  }

  startServer() {
    this.app.listen(this.port, () => {
      console.log(`🚀 Server running on port ${this.port}`);
      console.log(`📊 Metrics available at http://localhost:${this.port}/api/metrics`);
      console.log(`🏥 Health check at http://localhost:${this.port}/api/health`);
      console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
    });
  }

  // Graceful shutdown
  async shutdown() {
    console.log('🛑 Shutting down server...');
    
    try {
      await mongoose.disconnect();
      console.log('✅ MongoDB disconnected');
      
      if (this.redisClient) {
        await this.redisClient.quit();
        console.log('✅ Redis disconnected');
      }
      
      process.exit(0);
    } catch (error) {
      console.error('❌ Error during shutdown:', error);
      process.exit(1);
    }
  }
}

// Start server
const server = new Server();
server.initialize();

// Graceful shutdown handlers
process.on('SIGINT', () => server.shutdown());
process.on('SIGTERM', () => server.shutdown());

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

module.exports = server;
