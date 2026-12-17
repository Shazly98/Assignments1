const express = require("express");
const { initDb, getPool } = require("./db");

const app = express();
const PORT = 3000;

app.use(express.json());

// ---------------- Products CRUD ----------------

// create a product
app.post("/products", async function (req, res) {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;
    const pool = getPool();

    const [result] = await pool.query(
      "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
      [ProductName, Price, StockQuantity, SupplierID]
    );

    res.status(201).json({
      message: "Product created",
      ProductID: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// get all products
app.get("/products", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM Products");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// get product by id
app.get("/products/:id", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM Products WHERE ProductID = ?", [
      req.params.id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// update a product
app.put("/products/:id", async function (req, res) {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;
    const pool = getPool();

    const [result] = await pool.query(
      "UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?",
      [ProductName, Price, StockQuantity, SupplierID, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// delete product Eggs  (must be before /products/:id)
app.delete("/products/delete-eggs", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query("DELETE FROM Products WHERE ProductName = ?", ["Eggs"]);
    res.status(200).json({ message: "Eggs deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// delete a product
app.delete("/products/:id", async function (req, res) {
  try {
    const pool = getPool();
    const [result] = await pool.query("DELETE FROM Products WHERE ProductID = ?", [
      req.params.id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- Suppliers CRUD ----------------

app.post("/suppliers", async function (req, res) {
  try {
    const { SupplierName, ContactNumber } = req.body;
    const pool = getPool();

    const [result] = await pool.query(
      "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
      [SupplierName, ContactNumber]
    );

    res.status(201).json({
      message: "Supplier created",
      SupplierID: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/suppliers", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM Suppliers");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.put("/suppliers/:id", async function (req, res) {
  try {
    const { SupplierName, ContactNumber } = req.body;
    const pool = getPool();

    const [result] = await pool.query(
      "UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?",
      [SupplierName, ContactNumber, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    res.status(200).json({ message: "Supplier updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.delete("/suppliers/:id", async function (req, res) {
  try {
    const pool = getPool();
    const [result] = await pool.query("DELETE FROM Suppliers WHERE SupplierID = ?", [
      req.params.id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    res.status(200).json({ message: "Supplier deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- Sales ----------------

app.post("/sales", async function (req, res) {
  try {
    const { ProductID, QuantitySold, SaleDate } = req.body;
    const pool = getPool();

    const [result] = await pool.query(
      "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
      [ProductID, QuantitySold, SaleDate]
    );

    res.status(201).json({
      message: "Sale recorded",
      SaleID: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/sales", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM Sales");
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// sales for a specific product
app.get("/sales/product/:productId", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM Sales WHERE ProductID = ?", [
      req.params.productId,
    ]);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- ALTER TABLE endpoints ----------------

app.post("/alter/add-category", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query("ALTER TABLE Products ADD COLUMN Category VARCHAR(50)");
    res.status(200).json({ message: "Category column added" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/alter/remove-category", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query("ALTER TABLE Products DROP COLUMN Category");
    res.status(200).json({ message: "Category column removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/alter/contact-number", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query(
      "ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)"
    );
    res.status(200).json({ message: "ContactNumber changed to VARCHAR(15)" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/alter/productname-notnull", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query("ALTER TABLE Products MODIFY ProductName TEXT NOT NULL");
    res.status(200).json({ message: "ProductName is now NOT NULL" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- seed data ----------------

app.post("/seed", async function (req, res) {
  try {
    const pool = getPool();

    // a. supplier FreshFoods
    const [supplierResult] = await pool.query(
      "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
      ["FreshFoods", "01001234567"]
    );
    const supplierId = supplierResult.insertId;

    // b. 3 products
    const [milk] = await pool.query(
      "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
      ["Milk", 15.0, 50, supplierId]
    );
    await pool.query(
      "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
      ["Bread", 10.0, 30, supplierId]
    );
    await pool.query(
      "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
      ["Eggs", 20.0, 40, supplierId]
    );

    // c. sale of 2 Milk on 2025-05-20
    await pool.query(
      "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
      [milk.insertId, 2, "2025-05-20"]
    );

    res.status(201).json({ message: "Seed data inserted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// update Bread price to 25.00
app.patch("/products/update-bread", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query("UPDATE Products SET Price = 25.00 WHERE ProductName = ?", [
      "Bread",
    ]);
    res.status(200).json({ message: "Bread price updated to 25.00" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- reports ----------------

// total quantity sold for each product
app.get("/reports/total-sold", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query(`
      SELECT p.ProductID, p.ProductName, IFNULL(SUM(s.QuantitySold), 0) AS TotalSold
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      GROUP BY p.ProductID, p.ProductName
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// product with highest stock
app.get("/reports/highest-stock", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query(`
      SELECT * FROM Products
      WHERE StockQuantity = (SELECT MAX(StockQuantity) FROM Products)
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// suppliers whose names start with F
app.get("/reports/suppliers-f", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query(
      "SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'"
    );
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// products that have never been sold
app.get("/reports/never-sold", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query(`
      SELECT p.*
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      WHERE s.SaleID IS NULL
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// sales with product name, quantity, date
app.get("/reports/sales-details", async function (req, res) {
  try {
    const pool = getPool();
    const [rows] = await pool.query(`
      SELECT p.ProductName, s.QuantitySold, s.SaleDate
      FROM Sales s
      JOIN Products p ON s.ProductID = p.ProductID
    `);
    res.status(200).json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- admin user permissions ----------------

app.post("/admin/create-user", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query(
      "CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'store123'"
    );
    await pool.query(
      "GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost'"
    );
    await pool.query("FLUSH PRIVILEGES");
    res.status(200).json({ message: "store_manager created with SELECT, INSERT, UPDATE" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/admin/revoke-update", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query(
      "REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost'"
    );
    await pool.query("FLUSH PRIVILEGES");
    res.status(200).json({ message: "UPDATE revoked from store_manager" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/admin/grant-delete-sales", async function (req, res) {
  try {
    const pool = getPool();
    await pool.query(
      "GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost'"
    );
    await pool.query("FLUSH PRIVILEGES");
    res.status(200).json({ message: "DELETE granted on Sales table" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

initDb()
  .then(function () {
    app.listen(PORT, function () {
      console.log("Server is running on port " + PORT);
    });
  })
  .catch(function (err) {
    console.log("Database connection failed:", err);
    console.log("Make sure MySQL is running and check user/password in db.js");
  });
