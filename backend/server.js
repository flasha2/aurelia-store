require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const Product = require("./models/Product");
const Order = require("./models/Order");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/aurelia_db";

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files so the entire app works seamlessly on one origin as well
app.use(express.static(path.join(__dirname, "../frontend")));

// Helper to validate MongoDB ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// =========================================================
// PRODUCTS API ROUTES (/api/products)
// =========================================================

// GET /api/products (supports optional ?category= and ?search= filters)
app.get("/api/products", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }
    if (req.query.search) {
      filter.name = { $regex: req.query.search.trim(), $options: "i" };
    }

    const products = await Product.find(filter).sort({ createdAt: 1 });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products", details: err.message });
  }
});

// GET /api/products/:id
app.get("/api/products/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid product ID format" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch product", details: err.message });
  }
});

// POST /api/products
app.post("/api/products", async (req, res) => {
  try {
    const { name, category, price, rating, tag, material, dimensions, leadTime, image, description } = req.body;
    if (!name || !category || price === undefined || !material || !dimensions || !image || !description) {
      return res.status(400).json({
        error: "Missing required fields: name, category, price, material, dimensions, image, and description are required."
      });
    }

    const newProduct = await Product.create({
      name,
      category,
      price: Number(price),
      rating: rating !== undefined ? Number(rating) : 4.8,
      tag: tag || "Featured",
      material,
      dimensions,
      leadTime: leadTime || "3–5 Business Days",
      image,
      description
    });

    res.status(201).json(newProduct);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: "Failed to create product", details: err.message });
  }
});

// PUT /api/products/:id
app.put("/api/products/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid product ID format" });
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: "Failed to update product", details: err.message });
  }
});

// DELETE /api/products/:id
app.delete("/api/products/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid product ID format" });
    }

    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully", id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete product", details: err.message });
  }
});

// =========================================================
// ORDERS API ROUTES (/api/orders) - Second Collection
// =========================================================

// GET /api/orders
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch orders", details: err.message });
  }
});

// POST /api/orders
app.post("/api/orders", async (req, res) => {
  try {
    const { customerName, customerEmail, address, payment, itemsList } = req.body;

    if (!customerName || !customerEmail || !address || !Array.isArray(itemsList) || itemsList.length === 0) {
      return res.status(400).json({
        error: "Missing required order details: customerName, customerEmail, address, and non-empty itemsList are required."
      });
    }

    const itemsCount = itemsList.reduce((sum, item) => sum + Number(item.qty || 1), 0);
    const total = itemsList.reduce((sum, item) => sum + Number(item.lineTotal || 0), 0);
    const orderCode = `AUR-2026-${Math.floor(200 + Math.random() * 799)}`;

    const newOrder = await Order.create({
      orderCode,
      customerName,
      customerEmail,
      address,
      payment: payment || "Credit / Debit Card",
      itemsCount,
      itemsList,
      total,
      status: "Confirmed (Guest)"
    });

    res.status(201).json(newOrder);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: "Failed to place order", details: err.message });
  }
});

// Connect to MongoDB and start server
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB:", MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
