const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes (for tracking)
router.post('/page-view', analyticsController.trackPageView);
router.post('/product-view', analyticsController.trackProductView);

// Admin routes
router.use(protect);
router.use(authorize('admin'));
router.get('/dashboard', analyticsController.getDashboard);

module.exports = router;