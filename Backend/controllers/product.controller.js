import Product from "../models/product.model.js";

// 🟢 Add New Product
export const addProduct = async (req, res) => {
  try {
    const { name, price, description, category, sizes, colors } = req.body;
    const image = req.file?.path; // from Cloudinary

    if (!name || !price || !image)
      return res.status(400).json({ success: false, message: "Name, price & image required" });

    const product = await Product.create({
      name,
      price,
      description,
      category,
      sizes: sizes?.split(","),
      colors: colors?.split(","),
      image,
    });

    res.status(201).json({ success: true, message: "Product added successfully", product });
  } catch (err) {
    console.error("❌ Product Add Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 🟢 Get All Products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, products });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// 🟢 Get single product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    res.status(200).json({ success: true, product });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 🟢 Get related products by category
export const getRelatedProducts = async (req, res) => {
  try {
    const { category, excludeId } = req.query;
    const related = await Product.find({
      category,
      _id: { $ne: excludeId },
    }).limit(6);

    res.status(200).json({ success: true, related });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
