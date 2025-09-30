const express = require('express');
const { body } = require('express-validator');
const newsletterController = require('../controllers/newsletterController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Validation middleware
const subscribeValidation = [
  body('email').isEmail().normalizeEmail(),
  body('firstName').trim().isLength({ min: 2 }),
  body('lastName').optional().trim(),
  body('interests').optional().isArray()
];

// Public routes
router.post('/subscribe', subscribeValidation, newsletterController.subscribe);
router.post('/unsubscribe', newsletterController.unsubscribe);

// Admin routes
router.use(protect);
router.use(authorize('admin'));
router.get('/stats', newsletterController.getStats);

module.exports = router;