// src/controllers/View.controller.js
const productService = require('../services/Product.service');
const cartService = require('../services/Cart.service');
const MOCK_CART_ID = '665241b315668e2a3962d354'; 
const renderProducts = async (req, res, next) => {
    try {
        const options = {
            limit: req.query.limit || 10,
            page: req.query.page || 1,
            sort: req.query.sort || undefined, 
            query: {}
        };
        
        const productsData = await productService.getPaginatedProducts(options);
        res.render('products', { 
            title: 'Lista de Productos', 
            user: req.user,
            products: productsData.payload.docs,
            pagination: productsData.payload
        });
    } catch (error) {
        next(error); 
    }
};
const renderCart = async (req, res, next) => {
    try {
        const cartId = req.params.cid || MOCK_CART_ID; 
        const cart = await cartService.getCartById(cartId);
        if (!cart) {
            return res.status(404).render('error', { message: 'Carrito no encontrado' });
        }
        res.render('cart', { 
            title: `Carrito ${cartId}`,
            user: req.user,
            cart: cart
        });
    } catch (error) {
        next(error);
    }
};
const renderLogin = (req, res) => {
    res.render('login', { title: 'Iniciar Sesión' });
};
const renderRegister = (req, res) => {
    res.render('register', { title: 'Registro' });
};
module.exports = {
    renderProducts,
    renderCart,
    renderLogin,
    renderRegister,
};
