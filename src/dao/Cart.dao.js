// src/dao/Cart.dao.js
const CartModel = require('./models/Cart.model');
const create = async (cartData) => {
    return await CartModel.create(cartData);
};
const getById = async (cartId) => {
    return await CartModel.findById(cartId).populate('products.product').lean();
};
const addProduct = async (cartId, productId, quantity) => {
    return await CartModel.findByIdAndUpdate(
        cartId,
        {
            $push: {
                products: {
                    product: productId,
                    quantity: quantity
                }
            }
        },
        { new: true }
    ).lean();
};
const updateProductsInCart = async (cartId, newProductsArray) => {
    return await CartModel.findByIdAndUpdate(
        cartId,
        { products: newProductsArray },
        { new: true }
    ).lean();
};

module.exports = {
    create,
    getById,
    addProduct,
    updateProductsInCart,
};