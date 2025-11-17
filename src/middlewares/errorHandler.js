
const errorHandler = (err, req, res, next) => {
   
    const statusCode = err.status || 500; 
    
    
    res.status(statusCode).json({
        success: false,
        error: {
            message: err.message || 'Error interno del servidor',
            code: err.code 
        }
    });
};

module.exports = { errorHandler };