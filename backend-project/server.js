// ==========================================
// SRMS - Sales Record Management System
// ONE FILE - Everything in server.js
// ==========================================

// Import required packages
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

// ==========================================
// DATABASE CONNECTION
// ==========================================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "srms",
  port: 3306,
});

db.connect((error) => {
  if (error) {
    console.log("Error connecting to MySQL:", error.message);
    return;
  }
  console.log("Connected to MySQL database successfully!");
});

// ==========================================
// CREATE TABLES AUTOMATICALLY
// ==========================================
db.query(
  `CREATE TABLE IF NOT EXISTS customer (
    customerNumber INT PRIMARY KEY,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    telephone VARCHAR(20),
    address TEXT
  )`,
  (err) => {
    if (err) console.log("Error:", err.message);
    else console.log("Customer table ready");
  }
);

db.query(
  `CREATE TABLE IF NOT EXISTS product (
    productCode INT PRIMARY KEY,
    productName VARCHAR(200) NOT NULL,
    quantitySold INT DEFAULT 0,
    unitPrice DECIMAL(10, 2) DEFAULT 0.00
  )`,
  (err) => {
    if (err) console.log("Error:", err.message);
    else console.log("Product table ready");
  }
);

db.query(
  `CREATE TABLE IF NOT EXISTS sale (
    invoiceNumber INT PRIMARY KEY,
    salesDate DATE NOT NULL,
    paymentMethod VARCHAR(50),
    totalAmountPaid DECIMAL(10, 2) DEFAULT 0.00
  )`,
  (err) => {
    if (err) console.log("Error:", err.message);
    else console.log("Sale table ready");
  }
);

// ==========================================
// SETUP EXPRESS APP
// ==========================================
const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ==========================================
// TEST ROUTE
// ==========================================
app.get("/", (req, res) => {
  res.send("SRMS Backend is running!");
});

// ==========================================
// AUTH ROUTE - Login
// ==========================================
const users = [
  { username: "user", password: "user123" },
];

app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  const foundUser = users.find(
    (u) => u.username === username && u.password === password
  );

  if (foundUser) {
    res.json({ success: true, message: "Login successful", username: foundUser.username });
  } else {
    res.json({ success: false, message: "Invalid username or password" });
  }
});

// ==========================================
// CUSTOMER ROUTES
// ==========================================

// Get all customers
app.get("/api/customers", (req, res) => {
  db.query("SELECT * FROM customer", (error, results) => {
    if (error) return res.status(500).json({ message: "Error fetching customers" });
    res.json(results);
  });
});

// Add a customer
app.post("/api/customers", (req, res) => {
  const { customerNumber, firstName, lastName, telephone, address } = req.body;
  db.query(
    "INSERT INTO customer VALUES (?, ?, ?, ?, ?)",
    [customerNumber, firstName, lastName, telephone, address],
    (error, result) => {
      if (error) return res.status(500).json({ message: "Error adding customer" });
      res.json({ message: "Customer added successfully" });
    }
  );
});

// ==========================================
// PRODUCT ROUTES
// ==========================================

// Get all products
app.get("/api/products", (req, res) => {
  db.query("SELECT * FROM product", (error, results) => {
    if (error) return res.status(500).json({ message: "Error fetching products" });
    res.json(results);
  });
});

// Add a product
app.post("/api/products", (req, res) => {
  const { productCode, productName, quantitySold, unitPrice } = req.body;
  db.query(
    "INSERT INTO product VALUES (?, ?, ?, ?)",
    [productCode, productName, quantitySold, unitPrice],
    (error, result) => {
      if (error) return res.status(500).json({ message: "Error adding product" });
      res.json({ message: "Product added successfully" });
    }
  );
});

// ==========================================
// SALE ROUTES + REPORTS
// ==========================================

// Add a sale
app.post("/api/sales", (req, res) => {
  const { invoiceNumber, salesDate, paymentMethod, totalAmountPaid } = req.body;
  db.query(
    "INSERT INTO sale VALUES (?, ?, ?, ?)",
    [invoiceNumber, salesDate, paymentMethod, totalAmountPaid],
    (error, result) => {
      if (error) return res.status(500).json({ message: "Error adding sale" });
      res.json({ message: "Sale added successfully" });
    }
  );
});

// Get all sales
app.get("/api/sales", (req, res) => {
  db.query("SELECT * FROM sale ORDER BY salesDate DESC", (error, results) => {
    if (error) return res.status(500).json({ message: "Error fetching sales" });
    res.json(results);
  });
});

// Reports - Daily (placed BEFORE parameterized routes)
app.get("/api/sales/reports/daily", (req, res) => {
  db.query(
    "SELECT * FROM sale WHERE DATE(salesDate)=CURDATE() ORDER BY salesDate DESC",
    (error, results) => {
      if (error) return res.status(500).json({ message: "Error generating daily report" });
      res.json(results);
    }
  );
});

// Reports - Weekly
app.get("/api/sales/reports/weekly", (req, res) => {
  db.query(
    "SELECT * FROM sale WHERE YEARWEEK(salesDate)=YEARWEEK(CURDATE()) ORDER BY salesDate DESC",
    (error, results) => {
      if (error) return res.status(500).json({ message: "Error generating weekly report" });
      res.json(results);
    }
  );
});

// Reports - Monthly
app.get("/api/sales/reports/monthly", (req, res) => {
  db.query(
    "SELECT * FROM sale WHERE MONTH(salesDate)=MONTH(CURDATE()) AND YEAR(salesDate)=YEAR(CURDATE()) ORDER BY salesDate DESC",
    (error, results) => {
      if (error) return res.status(500).json({ message: "Error generating monthly report" });
      res.json(results);
    }
  );
});

// Update a sale (parameterized - placed AFTER static routes)
app.put("/api/sales/:invoiceNumber", (req, res) => {
  const { salesDate, paymentMethod, totalAmountPaid } = req.body;
  db.query(
    "UPDATE sale SET salesDate=?, paymentMethod=?, totalAmountPaid=? WHERE invoiceNumber=?",
    [salesDate, paymentMethod, totalAmountPaid, req.params.invoiceNumber],
    (error, result) => {
      if (error) return res.status(500).json({ message: "Error updating sale" });
      res.json({ message: "Sale updated successfully" });
    }
  );
});

// Delete a sale (parameterized - placed AFTER static routes)
app.delete("/api/sales/:invoiceNumber", (req, res) => {
  db.query("DELETE FROM sale WHERE invoiceNumber=?", [req.params.invoiceNumber], (error, result) => {
    if (error) return res.status(500).json({ message: "Error deleting sale" });
    res.json({ message: "Sale deleted successfully" });
  });
});

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
