import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true }
});

const Product = mongoose.model("Product", productSchema);

app.get("/products", async (_req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (_error) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

app.post("/products", async (req, res) => {
  try {
    const product = await Product.create({
      name: req.body.name,
      price: req.body.price
    });
    res.status(201).json(product);
  } catch (_error) {
    res.status(400).json({ message: "Error creating product" });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name, price: req.body.price },
      { new: true }
    );

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.json(product);
  } catch (_error) {
    res.status(400).json({ message: "Error updating product" });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      res.status(404).json({ message: "Product not found" });
      return;
    }

    res.json({ message: "Product deleted" });
  } catch (_error) {
    res.status(400).json({ message: "Error deleting product" });
  }
});

mongoose
  .connect("mongodb://127.0.0.1:27017/pep_week4")
  .then(() => {
    app.listen(3020, () => {
      console.log("Question 5 server running on http://localhost:3020");
    });
  })
  .catch(() => {
    console.log("MongoDB connection failed");
  });
