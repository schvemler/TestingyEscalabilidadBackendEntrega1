// routes/views.js

const express = require('express');
const router = express.Router();

const viewController = require('../controllers/View.controller'); 
const { authenticateToken } = require('../middlewares/auth'); 
router.get('/', viewController.renderProductList);
router.get('/', viewController.renderProductList);
router.get('/:pid', viewController.renderProductDetail);
router.get('/cart', authenticateToken, viewController.renderCart);
router.get('/profile', authenticateToken, viewController.renderProfile);


module.exports = router;