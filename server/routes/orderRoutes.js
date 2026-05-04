const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// CREATE
router.post("/create", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json(order);
});

// GET
router.get("/", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

// 🔥 UPDATE STATUS
router.put("/:id", async (req, res) => {
  try {
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});

module.exports = router;