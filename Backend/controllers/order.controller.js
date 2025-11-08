import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";

// 🧾 Create Order
export const createOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { shippingAddress, paymentMethod } = req.body;

    const cart = await Cart.findOne({ user: userId }).populate("items.productId");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: "Your cart is empty" });
    }

    const items = cart.items.map((item) => ({
      product: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price,
    }));

    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = new Order({
      user: userId,
      items,
      totalAmount,
      paymentMethod,
      shippingAddress,
    });

    await order.save();

    // clear cart after order placed
    await Cart.findOneAndDelete({ user: userId });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      orderId: order._id,
    });
  } catch (err) {
    console.error("❌ Create Order Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// 📋 Get All Orders for a user
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await Order.find({ user: userId }).populate("items.product");
    res.json({ success: true, orders });
  } catch (err) {
    console.error("❌ Get Orders Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
