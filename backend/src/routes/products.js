const express = require('express');
const productController = require('../controllers/productController');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

// All routes use optional auth (for analytics tracking)
router.use(optionalAuth);

// Public routes
router.get('/', productController.getProducts);
router.get('/popular', productController.getPopularProducts);
router.get('/search', productController.searchProducts);
router.get('/:id', productController.getProduct);

module.exports = router;