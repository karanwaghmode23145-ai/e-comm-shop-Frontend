import express from "express";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

/* 🟢 Create fake order */
router.post("/create-order", protect, async (req, res) => {
  try {
    const { amount } = req.body;

    const fakeOrder = {
      id: "test_order_" + Date.now(),
      amount,
      currency: "INR",
      status: "created",
    };

    res.json({ success: true, order: fakeOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/* 🟢 Simulate success payment */
router.post("/pay", protect, async (req, res) => {
  try {
    const { orderId, simulateStatus } = req.body;

    // simulateStatus can be "success" or "failed"
    if (simulateStatus === "success") {
      res.json({
        success: true,
        message: "Payment successful!",
        paymentId: "test_pay_" + Date.now(),
        orderId,
      });
    } else {
      res.json({
        success: false,
        message: "Payment failed, please retry.",
        orderId,
      });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
