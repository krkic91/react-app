import React, { useEffect, useState } from 'react';
import axios from 'axios';
 
const API_URL = 'http://localhost:5000/api/products';
 
function ProductManager() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', price: '' });
  const [editingId, setEditingId] = useState(null);
 
  useEffect(() => {
    fetchProducts();
  }, []);
 
  const fetchProducts = async () => {
    const res = await axios.get(API_URL);
    setProducts(res.data);
  };
 
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async e => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API_URL, form);
    }
    setForm({ name: '', price: '' });
    fetchProducts();
  };
 
  const handleEdit = product => {
    setForm({ name: product.name, price: product.price });
    setEditingId(product.id);
  };
 
  const handleDelete = async id => {
    await axios.delete(`${API_URL}/${id}`);
    fetchProducts();
  };
 
  return (
        <div>
        <h2>Product Manager</h2>
        <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" required type="number" />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
        </form>
        <ul>
                {products.map(p => (
        <li key={p.id}>
                    {p.name} - {p.price} 
        <button onClick={() => handleEdit(p)}>Edit</button>
        <button onClick={() => handleDelete(p.id)}>Delete</button>
        </li>
                ))}
        </ul>
        </div>
    );
}
 
export default ProductManager;