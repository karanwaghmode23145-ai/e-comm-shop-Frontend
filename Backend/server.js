// 📦 Import dependencies
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import wishlistRoutes from "./routes/wishlist.routes.js";
import orderRoutes from "./routes/order.routes.js";
import testPaymentRoutes from "./routes/testPayment.routes.js";
import reviewRoutes from "./routes/review.routes.js";



// 🔹 Load environment variables
dotenv.config();

// 🔹 Initialize Express
const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Cloudinary Configuration
cloudinary.config({
  cloud_name: "dawcnlfhs", 
  api_key: "882146624962383",       
  api_secret: "jjrZm_3uA8OiaMwqWBDUcAfOudU",
});

// 🔹 Multer + Cloudinary Storage Setup
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "myshop_uploads", // Folder name in Cloudinary
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

const upload = multer({ storage });

// 🔹 Upload Route
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    success: true,
    url: req.file.path, // Cloudinary hosted image URL
  });
});


// 🔹 MongoDB Connection (Clean - no deprecated options)
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// 🔹 Test Route
app.get("/", (req, res) => {
  res.send("🚀 Server is running successfully!");
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/test-payment", testPaymentRoutes);
app.use("/api/reviews", reviewRoutes);

// 🔹 Start Server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
