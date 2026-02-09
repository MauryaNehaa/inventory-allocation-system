const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

console.log("🚀 server.js loaded");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/inventoryDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error(err));

// Product schema
const productSchema = new mongoose.Schema({
  name: String,
  stock: Number
});

const Product = mongoose.model("Product", productSchema);

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// ORDER ROUTE (THIS IS WHAT WAS MISSING)
app.post("/order", async (req, res) => {
  const { productId, quantity } = req.body;

  try {
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    product.stock -= quantity;
    await product.save();

    res.json({
      message: "Order placed successfully",
      remainingStock: product.stock
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// START SERVER (MUST BE LAST)
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});


