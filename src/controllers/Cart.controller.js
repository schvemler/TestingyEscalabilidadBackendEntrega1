// src/controllers/Cart.controller.js
const cartService = require('../services/Cart.service'); 
const createCart = async (req, res, next) => {
    try {
        const userId = req.user ? req.user.id : req.body.userId;
        if (!userId) {
            throw new Error('Se requiere el ID del usuario para crear un carrito.');
        }
        const newCart = await cartService.createCart(userId);
        res.status(201).json({ status: 'success', payload: newCart });
    } catch (error) {
        next(error);
    }
};
const getCartById = async (req, res, next) => {
    try {
        const { cid } = req.params;
        const userId = req.user ? req.user.id : req.body.userId;
        const cart = await cartService.getCartById(cid, userId);
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        next(error);
    }
};
const addProductToCart = async (req, res, next) => {
    try {
        const { cid, pid } = req.params;
        const { quantity = 1 } = req.body; 
        const userId = req.user ? req.user.id : req.body.userId;
        const updatedCart = await cartService.addProductToCart(cid, pid, quantity, userId);
        res.json({ status: 'success', payload: updatedCart });
    } catch (error) {
        next(error);
    }
};
const purchaseCart = async (req, res, next) => {
    try {
        const { cid } = req.params;
        const userId = req.user ? req.user.id : 'default_user_id';
        const userEmail = req.user ? req.user.email : 'default@user.com'; 
        const result = await cartService.processPurchase(cid, userId, userEmail);
        res.json({ 
            status: 'success', 
            payload: result.ticket,
            rejectedProducts: result.rejectedProducts,
            message: 'Compra realizada con éxito. Los productos sin stock fueron devueltos.'
        });

    } catch (error) {
        next(error);
    }
};
module.exports = {
    createCart,
    getCartById,
    addProductToCart,
    purchaseCart, 
};
