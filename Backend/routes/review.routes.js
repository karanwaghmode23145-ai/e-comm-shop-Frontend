// routes/review.routes.js
import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import Product from "../models/product.model.js";

const router = express.Router();

// Add review
router.post("/:id", protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    const review = {
      user: req.user._id,
      userName: req.user.name,
      rating,
      comment,
      createdAt: new Date(),
    };

    product.reviews.push(review);
    await product.save();

    res.json({ success: true, message: "Review added successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
