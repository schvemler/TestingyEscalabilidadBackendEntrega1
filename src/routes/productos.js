// src/routes/productos.js
const express = require('express');
const router = express.Router();
const productController = require('../controllers/Product.controller');
const { authenticateToken, checkRole } = require('../middlewares/auth'); 
router.get('/', productController.getProducts);
router.get('/:pid', productController.getProductById);
router.post('/', authenticateToken, checkRole(['admin']), productController.createProduct);
router.put('/:pid', authenticateToken, checkRole(['admin']), productController.updateProduct);
router.delete('/:pid', authenticateToken, checkRole(['admin']), productController.deleteProduct);
module.exports = router;