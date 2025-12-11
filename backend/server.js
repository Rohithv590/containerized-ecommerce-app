const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const products = [
  { id: 1, name: "Sample Product 1", price: 99.99 },
  { id: 2, name: "Sample Product 2", price: 149.99 }
];

app.get('/api/health', (req, res) => {
  res.json({ status: "ok", timestamp: new Date() });
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const p = products.find(x => x.id === parseInt(req.params.id));
  if (!p) return res.status(404).json({ error: "Product not found" });
  res.json(p);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});