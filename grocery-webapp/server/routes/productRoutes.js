const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const isAdmin = require("../middleware/adminMiddleware");

// CREATE PRODUCT
router.post("/", async (req, res) => {
  try {
    const { title, price, description, category, image } = req.body;

    const product = new Product({
      title,
      price,
      description,
      category,
      image
    });

    await product.save();
    res.json({ message: "Product added successfully", product });

  } catch (error) {
    res.status(500).json({ message: "Error adding product" });
  }
});

router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

//admin
router.post("/", isAdmin, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: "Error adding product" });
  }
});

router.put("/:id", isAdmin, async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error updating product" });
  }
});

router.delete("/:id", isAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting product" });
  }
});

module.exports = router;