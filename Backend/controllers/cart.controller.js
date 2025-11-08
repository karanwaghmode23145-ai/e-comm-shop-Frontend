import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";

// 🛒 Add to Cart
export const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity, size, color } = req.body;

    const product = await Product.findById(productId);
    if (!product)
      return res.status(404).json({ success: false, message: "Product not found" });

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    const existingItem = cart.items.find(
      (item) =>
        item.productId.toString() === productId &&
        item.size === size &&
        item.color === color
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ productId, quantity, size, color });
    }

    await cart.save();

    res.status(200).json({ success: true, message: "Product added to cart", cart });
  } catch (err) {
    console.error("❌ AddToCart Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 🧺 Get User Cart
export const getCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const cart = await Cart.findOne({ user: userId }).populate("items.productId");

    if (!cart) return res.json({ success: true, cart: { items: [] } });

    res.json({ success: true, cart });
  } catch (err) {
    console.error("❌ GetCart Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ❌ Remove an item
export const removeCartItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);
    await cart.save();

    res.json({ success: true, message: "Item removed", cart });
  } catch (err) {
    console.error("❌ RemoveCartItem Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 🧹 Clear Cart
export const clearCart = async (req, res) => {
  try {
    const userId = req.user._id;
    await Cart.findOneAndDelete({ user: userId });
    res.json({ success: true, message: "Cart cleared" });
  } catch (err) {
    console.error("❌ ClearCart Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
