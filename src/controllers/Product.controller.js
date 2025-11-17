// src/controllers/Product.controller.js
const productService = require('../services/Product.service');
const getProducts = async (req, res, next) => {
    try {
        const options = {
            limit: req.query.limit || 10,
            page: req.query.page || 1,
            sort: req.query.sort || undefined, // e.g., 'price' or '-price'
            query: req.query.query ? JSON.parse(req.query.query) : {} // e.g., { status: true }
        };
        
        const products = await productService.getPaginatedProducts(options);
        
        res.status(200).json({ 
            status: 'success', 
            payload: products 
        });
    } catch (error) {
        next(error); 
    }
};
const getProductById = async (req, res, next) => {
    try {
        const { pid } = req.params;
        const product = await productService.getProductById(pid);
        
        if (!product) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado.' });
        }
        
        res.status(200).json({ status: 'success', payload: product });
    } catch (error) {
        next(error);
    }
};
const createProduct = async (req, res, next) => {
    try {
        const productData = req.body;
        const newProduct = await productService.createProduct(productData);
        
        res.status(201).json({ 
            status: 'success', 
            message: 'Producto creado exitosamente.',
            payload: newProduct 
        });
    } catch (error) {
        next(error);
    }
};
const updateProduct = async (req, res, next) => {
    try {
        const { pid } = req.params;
        const updateData = req.body;
        const updatedProduct = await productService.updateProduct(pid, updateData);
        
        if (!updatedProduct) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado para actualizar.' });
        }
        
        res.status(200).json({ 
            status: 'success', 
            message: 'Producto actualizado exitosamente.',
            payload: updatedProduct 
        });
    } catch (error) {
        next(error);
    }
};
const deleteProduct = async (req, res, next) => {
    try {
        const { pid } = req.params;
        const deletedProduct = await productService.deleteProduct(pid);
        
        if (!deletedProduct) {
            return res.status(404).json({ status: 'error', message: 'Producto no encontrado para eliminar.' });
        }
        
        res.status(200).json({ status: 'success', message: 'Producto eliminado exitosamente.' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
};
