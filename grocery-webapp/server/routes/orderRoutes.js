const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Product = require("../models/Product");

router.post("/", async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body); // 👈 ADD THIS

    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "Missing data" });
    }

    const product = await Product.findById(productId);
    console.log("PRODUCT FOUND:", product); // 👈 ADD THIS

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const newOrder = new Order({
      userId,
      items: [
        {
          productId: product._id,
          quantity: 1,
        },
      ],
      totalAmount: product.price,
    });

    await newOrder.save();

    res.status(201).json(newOrder);

  } catch (err) {
    console.error("ORDER ERROR:", err); // 👈 VERY IMPORTANT
    res.status(500).json({ message: "Order failed" });
  }
});

// ORDER HISTORY
router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .populate("items.productId");

    res.json(orders);

  } catch (err) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});


// CANCEL ORDER
router.delete("/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error cancelling order" });
  }
});


module.exports = router;
