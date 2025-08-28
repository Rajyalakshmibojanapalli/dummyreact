import express from "express";
import Cart from "../models/Cart.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get user cart
router.get("/", protect, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user }).populate("items.productId");
  res.json(cart || { items: [] });
});

// Add item to cart
router.post("/add", protect, async (req, res) => {
  const { productId, quantity } = req.body;
  let cart = await Cart.findOne({ userId: req.user });

  if (!cart) {
    cart = await Cart.create({ userId: req.user, items: [{ productId, quantity }] });
  } else {
    const itemIndex = cart.items.findIndex((i) => i.productId.toString() === productId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }
    await cart.save();
  }

  res.json(cart);
});

// Remove item
router.post("/remove", protect, async (req, res) => {
  const { productId } = req.body;
  let cart = await Cart.findOne({ userId: req.user });

  if (cart) {
    cart.items = cart.items.filter((i) => i.productId.toString() !== productId);
    await cart.save();
  }

  res.json(cart);
});

export default router;
