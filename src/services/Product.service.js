// src/services/Product.service.js
const productDAO = require('../dao/Product.dao');
const CustomError = require('../utils/errors'); 
class ProductService {
    async getProducts(query, options) {
        return await productDAO.getPaginated(query, options);
    }
    async getProductById(id) {
        const product = await productDAO.getById(id);
        if (!product) {
            throw new CustomError(404, 'Producto no encontrado.', 'ProductNotFound');
        }
        return product;
    }
    async createProduct(productData) {
        // Aquí se pueden agregar validaciones de negocio
        return await productDAO.create(productData);
    }
    async updateProductStock(id, newStock) {
        const product = await this.getProductById(id);
        
        if (newStock < 0) {
            throw new CustomError(400, 'El stock no puede ser negativo.', 'InvalidStockValue');
        }

        return await productDAO.update(id, { stock: newStock });
    }
}
module.exports = new ProductService();