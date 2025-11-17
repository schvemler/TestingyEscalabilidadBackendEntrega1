// src/middlewares/auth.js
const jwt = require('jsonwebtoken');
const CustomError = require('../utils/errors'); 
const JWT_SECRET = process.env.JWT_SECRET || 'mi_secreto_super_seguro';
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    // El token viene en formato "Bearer [token]"
    const token = authHeader && authHeader.split(' ')[1]; 
    
    if (token == null) {
        return next(new CustomError(401, 'Token de autenticación faltante.', 'MissingToken'));
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            // Error 403: Prohibido (Token inválido, expirado, etc.)
            return next(new CustomError(403, 'Token inválido o expirado.', 'InvalidToken'));
        }
        req.user = user;
        next(); 
    });
};
const checkRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return next(new CustomError(403, 'Acceso denegado: Usuario no autenticado o rol no definido.', 'RoleUndefined'));
        }
        if (!allowedRoles.includes(req.user.role)) {
            return next(new CustomError(403, 'Acceso denegado: No tiene el rol necesario.', 'ForbiddenRole'));
        }
        next();
    };
};

module.exports = {
    authenticateToken,
    checkRole,
};
