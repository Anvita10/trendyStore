const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
} = require('../controllers/productController');

// /api/products
router.get('/:id', getProductById);
router.get('/', getAllProducts);

module.exports = router;
