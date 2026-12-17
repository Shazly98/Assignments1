const mysql = require("mysql2/promise");

// change password if your MySQL root user has a password
const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
};

let pool;

async function initDb() {
  // connect without database first, so we can create it
  const connection = await mysql.createConnection(dbConfig);

  await connection.query("CREATE DATABASE IF NOT EXISTS retail_store");
  await connection.end();

  pool = mysql.createPool({
    ...dbConfig,
    database: "retail_store",
    waitForConnections: true,
    connectionLimit: 10,
    dateStrings: true,
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Suppliers (
      SupplierID INT PRIMARY KEY AUTO_INCREMENT,
      SupplierName TEXT,
      ContactNumber TEXT
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Products (
      ProductID INT PRIMARY KEY AUTO_INCREMENT,
      ProductName TEXT,
      Price DECIMAL(10, 2),
      StockQuantity INT,
      SupplierID INT,
      FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS Sales (
      SaleID INT PRIMARY KEY AUTO_INCREMENT,
      ProductID INT,
      QuantitySold INT,
      SaleDate DATE,
      FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
    )
  `);

  console.log("Database and tables are ready");
}

function getPool() {
  return pool;
}

module.exports = { initDb, getPool };
