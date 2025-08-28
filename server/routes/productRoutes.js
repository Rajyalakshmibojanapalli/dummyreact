import express from "express";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

// ✅ Create Product (Admin Only)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, description, price, image, category, stock } = req.body;

    const product = new Product({
      name,
      description,
      price,
      image,
      category,
      stock,
      createdBy: req.user._id,
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(500).json({ message: "Failed to add product", error: err.message });
  }
});

// ✅ Get All Products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});
router.post("/products", protect, adminOnly, async (req, res) => {
  const { name, price, description, image } = req.body;

  const product = new Product({
    name,
    price,
    description,
    image,
  });

  await product.save();
  res.status(201).json(product);
});
// ✅ Get Product by ID
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

export default router;
