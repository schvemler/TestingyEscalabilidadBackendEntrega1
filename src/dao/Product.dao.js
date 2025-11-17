// src/dao/Product.dao.js
const ProductModel = require('./models/Product.model'); 
const getPaginated = async (query, options) => {
    return await ProductModel.paginate(query, options);
};
const getById = async (id) => {
    return await ProductModel.findById(id).lean();
};
const create = async (productData) => {
    return await ProductModel.create(productData);
};
const update = async (id, updateData) => {
    return await ProductModel.findByIdAndUpdate(id, updateData, { new: true }).lean();
};
const remove = async (id) => {
    return await ProductModel.findByIdAndDelete(id).lean();
};
module.exports = {
    getPaginated,
    getById,
    create,
    update,
    remove,
};