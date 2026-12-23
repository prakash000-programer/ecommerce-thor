
const pool = require("../config/database");

// Find user by email
const findUserByEmail = async (email) => {
    const query = `
        SELECT id, name, email, password, role
        FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};

// Find user by ID
const findUserById = async (id) => {
    const query = `
        SELECT id, name, email, role
        FROM users
        WHERE id = $1
    `;

    const result = await pool.query(query, [id]);

    return result.rows[0];
};

// Create a new user
const createUser = async (name, email, hashedPassword) => {
    const query = `
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, 'customer')
        RETURNING id, name, email, role
    `;

    const result = await pool.query(query, [
        name,
        email,
        hashedPassword
    ]);

    return result.rows[0];
};

// Update user profile
const updateUser = async (id, name, email) => {
    const query = `
        UPDATE users
        SET name = $1, email = $2
        WHERE id = $3
        RETURNING id, name, email, role
    `;

    const result = await pool.query(query, [
        name,
        email,
        id
    ]);

    return result.rows[0];
};

module.exports = {
    findUserByEmail,
    findUserById,
    createUser,
    updateUser
};
