
const productModel = require("../models/productModel");

const createProduct = async (productData) => {
    return await productModel.createProduct(productData);
};

const getAllProducts = async () => {
    return await productModel.getAllProducts();
};

const getProductById = async (id) => {
    const product = await productModel.findProductById(id);

    if (!product) {
        throw new Error("Product not found");
    }

    return product;
};

const updateProduct = async (id, productData) => {
    const existingProduct = await productModel.findProductById(id);

    if (!existingProduct) {
        throw new Error("Product not found");
    }

    return await productModel.updateProduct(id, productData);
};

const deleteProduct = async (id) => {
    const existingProduct = await productModel.findProductById(id);

    if (!existingProduct) {
        throw new Error("Product not found");
    }

    return await productModel.deleteProduct(id);
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
