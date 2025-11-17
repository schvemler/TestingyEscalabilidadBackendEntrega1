// src/dao/models/Cart.model.js

const mongoose = require('mongoose');
const productInCartSchema = new mongoose.Schema({
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 }
}, { _id: false }); 

const cartSchema = new mongoose.Schema({
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true }, 
    products: { type: [productInCartSchema], default: [] }
}, {
    timestamps: true 
});
const CartModel = mongoose.model('Cart', cartSchema);
module.exports = CartModel;
