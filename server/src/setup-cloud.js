const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

async function setup() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: { rejectUnauthorized: false },
    multipleStatements: true,
  });

  let sql = fs.readFileSync(path.join(__dirname, '../schema.sql'), 'utf8');
  sql = sql.replace(/CREATE DATABASE[\s\S]*?;/i, '').replace(/USE\s+\w+;/i, '');

  await conn.query(sql);
  console.log('✅ Cloud MySQL Tables Created!');
  await conn.end();
}
setup().catch(console.error);