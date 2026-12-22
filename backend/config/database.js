
const { Pool } = require("pg");

// PostgreSQL connection pool
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT) || 5432,

    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000
});

// Check database connection
pool.on("connect", () => {
    console.log("PostgreSQL client connected successfully");
});

// Handle unexpected database errors
pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL error:", error.message);
});

// Export pool for other backend files
module.exports = pool;
