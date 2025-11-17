// src/controllers/Auth.controller.js
const authService = require('../services/Auth.service');
const register = async (req, res, next) => {
    try {
        const userData = req.body;
        const result = await authService.registerUser(userData);
        
        res.status(201).json({ 
            status: 'success', 
            message: 'Registro exitoso.',
            token: result.token 
        });
    } catch (error) {
        next(error); 
    }
};
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await authService.loginUser(email, password);
        
        res.status(200).json({ 
            status: 'success', 
            message: 'Login exitoso.',
            token: result.token 
        });
    } catch (error) {
        next(error); 
    }
};

module.exports = {
    register,
    login,
};
