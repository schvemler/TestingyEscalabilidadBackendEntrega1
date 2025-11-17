// src/dao/models/Product.model.js

const mongoose = require('mongoose');
const mongoosePaginate = require('mongoose-paginate-v2');

const productSchema = new mongoose.Schema({
    title: { type: String, required: true, index: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    code: { type: String, required: true, unique: true },
    stock: { type: Number, required: true, default: 0 },
    category: { type: String, required: true, index: true },
    status: { type: Boolean, default: true },
    thumbnails: { type: [String], default: [] },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: 'admin' } 
}, {
    timestamps: true 
});
productSchema.plugin(mongoosePaginate);

const ProductModel = mongoose.model('Product', productSchema);

module.exports = ProductModel;