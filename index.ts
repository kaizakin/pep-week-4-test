import express from "express";
type Product = {
  id: number;
  name: string;
  price: number;
};

let products: Product[] = [
  { id: 1, name: "Phone", price: 20000 },
  { id: 2, name: "Watch", price: 3000 }
];

const app = express();
app.use(express.json());

function logger(req: express.Request, _res: express.Response, next: express.NextFunction) {
  console.log("Middleware called");
  console.log("Api Info :", req.method, req.path);
  next();
}

function validateProduct(req: express.Request, res: express.Response, next: express.NextFunction) {
  const name = req.body.name;
  const price = req.body.price;
  if (typeof name !== "string" || name.trim() === "" || typeof price !== "number" || price <= 0) {
    res.status(400).json({ message: "Invalid input" });
    return;
  }
  next();
}

app.use(logger);

app.get("/products", (_req, res) => {
  res.json(products);
});

app.post("/products", validateProduct, (req, res) => {
  const id = products.length ? products[products.length - 1]!.id + 1 : 1;
  const product: Product = {
    id: id,
    name: req.body.name,
    price: req.body.price
  };
  products.push(product);
  res.status(201).json(product);
});

app.listen(3010, () => {
  console.log("Server running on http://localhost:3010");
});
