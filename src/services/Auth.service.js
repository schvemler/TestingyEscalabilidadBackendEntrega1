// src/services/Auth.service.js
const jwt = require('jsonwebtoken');
const userDAO = require('../dao/User.dao');
const CustomError = require('../utils/errors'); 
const JWT_SECRET = process.env.JWT_SECRET || 'mi_secreto_super_seguro';
class AuthService {
    async registerUser(userData) {
        const { email } = userData;
        const existingUser = await userDAO.findByEmail(email);
        if (existingUser) {
            throw new CustomError(409, 'El email ya está registrado.', 'UserAlreadyExists');
        }
        const newUser = await userDAO.create(userData);
        const token = this.generateToken(newUser);
        return { user: newUser, token };
    }
    async loginUser(email, password) {
        const user = await userDAO.findByEmail(email);
        if (!user) {
            throw new CustomError(401, 'Credenciales inválidas.', 'InvalidCredentials');
        }
        const isMatch = await userDAO.comparePassword(user._id, password);
        
        if (!isMatch) {
            throw new CustomError(401, 'Credenciales inválidas.', 'InvalidCredentials');
        }
        const token = this.generateToken(user);
        return { user, token };
    }
    generateToken(user) {
        const payload = {
            id: user._id,
            email: user.email,
            role: user.role
        };
        return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
    }
}
module.exports = new AuthService();