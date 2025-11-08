import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  addToCart,
  getCart,
  removeCartItem,
  clearCart,
} from "../controllers/cart.controller.js";

const router = express.Router();

router.post("/add", protect, addToCart);
router.get("/", protect, getCart);
router.delete("/:itemId", protect, removeCartItem);
router.delete("/", protect, clearCart);

export default router;
