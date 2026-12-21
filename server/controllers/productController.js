const Product = require("../models/Product");

// Get all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add product
exports.addProduct = async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;

    if (!name?.trim() || !category?.trim() || price === undefined || quantity === undefined ||
        price === "" || quantity === "") {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0 ||
        !Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
      return res.status(400).json({ message: "Invalid price or quantity" });
    }

    const product = await Product.create({
      name,
      category,
      price,
      quantity,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;

    if (!name?.trim() || !category?.trim() ||
        price === undefined || quantity === undefined ||
        price === "" || quantity === "") {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0 ||
        !Number.isInteger(Number(quantity)) || Number(quantity) < 0) {
      return res.status(400).json({ message: "Invalid price or quantity" });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: name.trim(),
        category: category.trim(),
        price: Number(price),
        quantity: Number(quantity),
      },
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};