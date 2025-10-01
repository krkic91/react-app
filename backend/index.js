const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
 
const app = express();
const PORT = 5000;
 
app.use(cors());
app.use(bodyParser.json());

//DB simulation
let products = [
  { id: 1, name: 'Product 1', price: 100 },
  { id: 2, name: 'Product 2', price: 200 }
];

// CRUD APIs
 
// Lấy danh sách sản phẩm
app.get('/api/products', (req, res) => {
  res.json(products);
});
 
// Lấy chi tiết sản phẩm
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Not found' });
  res.json(product);
});
 
// Thêm sản phẩm mới
app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  const newProduct = { id: Date.now(), name, price };
  products.push(newProduct);
  res.status(201).json(newProduct);
});
 
// Sửa sản phẩm
app.put('/api/products/:id', (req, res) => {
  const { name, price } = req.body;
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: 'Not found' });
  product.name = name;
  product.price = price;
  res.json(product);
});
 
// Xóa sản phẩm
app.delete('/api/products/:id', (req, res) => {
  products = products.filter(p => p.id !== parseInt(req.params.id));
  res.json({ message: 'Deleted' });
});
 
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
 