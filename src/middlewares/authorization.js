// middlewares/authorization.js
/**
 * @param {string} requiredRole 
 * @returns {Function}
 */
const checkRole = (requiredRole) => {
    
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(401).json({ 
                success: false, 
                message: 'No autenticado. Por favor, inicie sesión.' 
            });
        }

        const userRole = req.user.role;
        if (userRole.toLowerCase() === requiredRole.toLowerCase()) {
            next();
        } else {
            // 403 Forbidden: El usuario está logueado, pero no tiene el rol necesario.
            return res.status(403).json({
                success: false,
                message: `Acceso denegado. Se requiere el rol: ${requiredRole}. Su rol es: ${userRole}.`
            });
        }
    };
};

module.exports = { checkRole };