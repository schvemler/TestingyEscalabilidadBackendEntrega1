// routes/carts.js
const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middlewares/auth'); 
const { checkRole } = require('../middlewares/authorization'); 
const cartController = require('../controllers/Cart.controller'); 
router.get(
    '/:cid', 
    authenticateToken, 
    cartController.getCartById
);
router.post(
    '/', 
    authenticateToken, 
    cartController.createCart
);

router.post(
    '/:cid/products/:pid', 
    authenticateToken, 
    cartController.addProductToCart
);
router.put(
    '/:cid/products/:pid', 
    authenticateToken, 
    cartController.updateProductQuantity
);
router.delete(
    '/:cid/products/:pid', 
    authenticateToken, 
    cartController.removeProductFromCart
);
router.delete(
    '/:cid', 
    authenticateToken, 
    cartController.clearCart
);
router.post(
    '/:cid/purchase', 
    authenticateToken, 
    cartController.finalizePurchase
);


module.exports = router;