import express from "express";
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { v2 as cloudinary } from "cloudinary";
import Product from "../models/product.model.js"; // ✅ FIX: Import Product model
import {
  addProduct,
  getAllProducts,
  getProductById,
  getRelatedProducts,
} from "../controllers/product.controller.js";

const router = express.Router();

// 🔹 Cloudinary Configuration
cloudinary.config({
  cloud_name: "dawcnlfhs",
  api_key: "882146624962383",
  api_secret: "jjrZm_3uA8OiaMwqWBDUcAfOudU",
});

// 🔹 Multer + Cloudinary Integration
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "myshop_products",
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

const upload = multer({ storage });

// 🟢 ROUTES

// Add a new product (with image upload)
router.post("/add", upload.single("image"), addProduct);

// Get all products
router.get("/", getAllProducts);

// Get a single product by ID
router.get("/:id", getProductById);

// Get related products by category
router.get("/related/products", getRelatedProducts);

// Get products by category (e.g. Men / Women)
router.get("/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find({ category });
    res.json({ success: true, products });
  } catch (error) {
    console.error("❌ Category Fetch Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
