// src/dao/User.dao.js
const UserModel = require('./models/User.model');
const findByEmail = async (email) => {
    return await UserModel.findOne({ email }).lean();
};
const findById = async (id) => {
    return await UserModel.findById(id).lean();
};
const create = async (userData) => {
    // La contraseña se hashea en el middleware pre-save del modelo
    return await UserModel.create(userData);
};
module.exports = {
    findByEmail,
    findById,
    create,
};
