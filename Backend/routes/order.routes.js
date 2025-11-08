import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { createOrder, getUserOrders } from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/", protect, getUserOrders);

router.post("/pay", protect, async (req, res) => {
  const { orderId, simulateStatus } = req.body;
  const success = simulateStatus === "success";

  await Order.create({
    userId: req.user._id,
    orderId,
    amount: 999,
    paymentStatus: success ? "paid" : "failed",
  });

  res.json({
    success,
    message: success ? "Payment success!" : "Payment failed!",
  });
});

export default router;
