import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "gptadmin",
  password: process.env.DB_PASSWORD || "123456",
  database: process.env.DB_NAME || "gpt-clone",
});

export default db;
