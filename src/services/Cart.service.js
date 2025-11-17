// src/services/Cart.service.js
const cartDAO = require('../dao/Cart.dao'); 
const productDAO = require('../dao/Product.dao'); 
const ticketDAO = require('../dao/Ticket.dao'); 
const CustomError = require('../utils/errors'); 
const uuid = require('uuid'); 
const uuidv4 = uuid.v4;
const _checkCartOwnership = async (cartId, userId) => {
    const cart = await cartDAO.getById(cartId);
    if (!cart) {
        throw new CustomError(`Carrito con ID ${cartId} no encontrado.`, 404);
    }
    if (cart.ownerId.toString() !== userId.toString()) {
        throw new CustomError('Acceso denegado. No eres el propietario de este carrito.', 403);
    }
    return cart;
};
const createCart = async (userId) => {
    const cartData = { ownerId: userId, products: [] }; 
    return await cartDAO.create(cartData);
};
const getCartById = async (cartId, userId) => {
    return await _checkCartOwnership(cartId, userId);
};
const addProductToCart = async (cartId, productId, quantity, userId) => {
    await _checkCartOwnership(cartId, userId);
    const product = await productDAO.getById(productId);
    if (!product) {
        throw new CustomError(`Producto con ID ${productId} no encontrado.`, 404);
    }
    if (product.stock < quantity) {
        throw new CustomError(`Stock insuficiente para el producto ${product.title}. Stock disponible: ${product.stock}`, 400);
    }
    return await cartDAO.addProduct(cartId, productId, quantity);
};
const processPurchase = async (cartId, userId, userEmail) => {
    const cart = await _checkCartOwnership(cartId, userId);
    if (cart.products.length === 0) {
        throw new CustomError('El carrito está vacío, no se puede realizar la compra.', 400);
    }
    let productsToPurchase = [];
    let productsRejected = [];
    let totalAmount = 0;
    for (const item of cart.products) {
        const productId = item.product._id || item.product; 
        const product = await productDAO.getById(productId); 
        const requestedQuantity = item.quantity;
        if (!product || product.stock < requestedQuantity) {
            productsRejected.push(item);
        } else {
            productsToPurchase.push({ 
                productId: productId, 
                quantity: requestedQuantity, 
                price: product.price 
            });
            await productDAO.updateStock(productId, product.stock - requestedQuantity);
            totalAmount += product.price * requestedQuantity;
        }
    }
    let ticket = null;
    if (productsToPurchase.length > 0) {
        const ticketData = {
            code: uuidv4(),
            purchase_datetime: new Date(),
            amount: totalAmount,
            purchaser: userEmail,
            items: productsToPurchase
        };
        ticket = await ticketDAO.create(ticketData);
        await cartDAO.updateProductsInCart(cartId, productsRejected);
    }
    if (!ticket) {
        throw new CustomError('No se pudo procesar la compra. Todos los productos tienen stock insuficiente.', 400);
    }
    return {
        ticket: ticket,
        rejectedProducts: productsRejected
    };
};
module.exports = {
    createCart,
    getCartById,
    addProductToCart,
    processPurchase
};