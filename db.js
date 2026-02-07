import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

let db;

export async function initializeDb() {
  try {
    db = await mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true
    });
    console.log("✅ Database pool created successfully");
    return db;
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    throw error;
  }
}

export function getDb() {
  if (!db) {
    throw new Error("Database not initialized. Call initializeDb() first.");
  }
  return db;
}
