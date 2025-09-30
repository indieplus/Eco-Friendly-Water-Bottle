const express = require('express');
const abTestController = require('../controllers/abTestController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/conversion', abTestController.trackConversion);
router.get('/variant', abTestController.getVariant);

// Admin routes
router.use(protect);
router.use(authorize('admin'));
router.get('/results/:testName', abTestController.getResults);

module.exports = router;