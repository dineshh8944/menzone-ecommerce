const express = require('express');
const router = express.Router();
const { getProducts, getProductById, seedProducts } = require('../controllers/productController');

router.get('/', getProducts);
router.post('/seed', seedProducts);   // ← seed MUST be before /:id
router.get('/:id', getProductById);
module.exports = router;
