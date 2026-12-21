const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'library_management_db',
  waitForConnections: true,
  connectionLimit: 10,
  // Cloud MySQL (যেমন TiDB / Aiven)-এর জন্য SSL চালু রাখতে হয়:
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
});

module.exports = {
  pool,
  query: (sql, params = []) => pool.query(sql, params),
};