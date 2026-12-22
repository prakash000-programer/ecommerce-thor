
const pool = require("../config/database");

// Get all products
const getAllProducts = async () => {
    const query = `
        SELECT *
        FROM products
        ORDER BY id DESC
    `;

    const result = await pool.query(query);

    return result.rows;
};

// Get product by ID
const getProductById = async (id) => {
    const query = `
        SELECT *
        FROM products
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

// Create a product
const createProduct = async (productData) => {
    const {
        name,
        description,
        price,
        stock,
        category_id,
        image_url
    } = productData;

    const query = `
        INSERT INTO products
        (name, description, price, stock, category_id, image_url)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `;

    const result = await pool.query(query, [
        name,
        description,
        price,
        stock,
        category_id,
        image_url
    ]);

    return result.rows[0];
};

// Update a product
const updateProduct = async (id, productData) => {
    const {
        name,
        description,
        price,
        stock,
        category_id,
        image_url
    } = productData;

    const query = `
        UPDATE products
        SET name = $1,
            description = $2,
            price = $3,
            stock = $4,
            category_id = $5,
            image_url = $6
        WHERE id = $7
        RETURNING *
    `;

    const result = await pool.query(query, [
        name,
        description,
        price,
        stock,
        category_id,
        image_url,
        id
    ]);

    return result.rows[0];
};

// Delete a product
const deleteProduct = async (id) => {
    const query = `
        DELETE FROM products
        WHERE id = $1
        RETURNING id
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
