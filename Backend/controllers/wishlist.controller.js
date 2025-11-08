import Wishlist from "../models/wishlist.model.js";
import Product from "../models/product.model.js";

// ❤️ Add to wishlist
export const addToWishlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    let wishlist = await Wishlist.findOne({ user: userId });

    if (!wishlist) wishlist = new Wishlist({ user: userId, products: [] });

    if (wishlist.products.includes(productId)) {
      return res.status(400).json({ success: false, message: "Already in wishlist" });
    }

    wishlist.products.push(productId);
    await wishlist.save();

    res.status(200).json({ success: true, message: "Added to wishlist", wishlist });
  } catch (err) {
    console.error("❌ AddToWishlist Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 🧾 Get wishlist
export const getWishlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const wishlist = await Wishlist.findOne({ user: userId }).populate("products");

    if (!wishlist) return res.json({ success: true, wishlist: { products: [] } });

    res.json({ success: true, wishlist });
  } catch (err) {
    console.error("❌ GetWishlist Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ❌ Remove from wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;

    const wishlist = await Wishlist.findOne({ user: userId });
    if (!wishlist)
      return res.status(404).json({ success: false, message: "Wishlist not found" });

    wishlist.products = wishlist.products.filter(
      (p) => p.toString() !== productId
    );

    await wishlist.save();

    res.json({ success: true, message: "Removed from wishlist", wishlist });
  } catch (err) {
    console.error("❌ RemoveFromWishlist Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 🧹 Clear wishlist
export const clearWishlist = async (req, res) => {
  try {
    const userId = req.user._id;
    await Wishlist.findOneAndDelete({ user: userId });
    res.json({ success: true, message: "Wishlist cleared" });
  } catch (err) {
    console.error("❌ ClearWishlist Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
