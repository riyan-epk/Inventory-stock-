import React, { useEffect, useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ name: "", category: "", supplier: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchSuppliers();
  }, []);

  const fetchProducts = () =>
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(setProducts);

  const fetchCategories = () =>
    fetch("http://localhost:5000/api/categories")
      .then(res => res.json())
      .then(setCategories);

  const fetchSuppliers = () =>
    fetch("http://localhost:5000/api/suppliers")
      .then(res => res.json())
      .then(setSuppliers);

  const handleSubmit = async e => {
    e.preventDefault();
    const url = editingId
      ? `http://localhost:5000/api/products/${editingId}`
      : "http://localhost:5000/api/products";
    const method = editingId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    fetchProducts();
    setForm({ name: "", category: "", supplier: "" });
    setEditingId(null);

    if (!editingId) {
      const qty = parseInt(prompt("Enter initial stock for this product:"));
      if (qty && qty > 0) {
        await fetch(`http://localhost:5000/api/products/in/${data._id}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ qty }),
        });
        fetchProducts();
      }
    }
  };

  const handleEdit = p => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      category: p.category?._id || "",
      supplier: p.supplier?._id || "",
    });
  };

  const handleDelete = id => {
    if (!window.confirm("Delete this product?")) return;
    fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" })
      .then(fetchProducts);
  };

  const handleStock = async (id, type) => {
    const qty = parseInt(prompt(`Enter quantity to ${type}:`));
    if (!qty || qty <= 0) return;
    await fetch(`http://localhost:5000/api/products/${type}/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qty }),
    });
    fetchProducts();
  };

  // Styles
  const inputStyle = {
    padding: "8px",
    marginRight: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };
  const buttonStyle = {
    padding: "8px 12px",
    marginRight: "5px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "500",
  };
  const addButtonStyle = { ...buttonStyle, background: "#10b981", color: "white" };
  const editButtonStyle = { ...buttonStyle, background: "#3b82f6", color: "white" };
  const deleteButtonStyle = { ...buttonStyle, background: "#ef4444", color: "white" };
  const stockButtonStyle = { ...buttonStyle, background: "#f59e0b", color: "white" };

  return (
    <div>
      <h2 style={{ marginBottom: "20px", fontSize: "28px" }}>Products</h2>

      {/* Product Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input
          style={inputStyle}
          type="text"
          placeholder="Product Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <select
          style={inputStyle}
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select
          style={inputStyle}
          value={form.supplier}
          onChange={e => setForm({ ...form, supplier: e.target.value })}
        >
          <option value="">Select Supplier</option>
          {suppliers.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
        </select>
        <button type="submit" style={addButtonStyle}>{editingId ? "Update" : "Add"} Product</button>
      </form>

      {/* Products Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "10px", overflow: "hidden" }}>
        <thead style={{ background: "#1f2937", color: "#fff" }}>
          <tr>
            <th style={{ padding: "12px" }}>Name</th>
            <th>Category</th>
            <th>Supplier</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p._id} style={{ textAlign: "center", borderBottom: "1px solid #e5e7eb" }}>
              <td style={{ padding: "10px" }}>{p.name}</td>
              <td>{p.category?.name}</td>
              <td>{p.supplier?.name}</td>
              <td style={{ color: p.stock <= p.lowStockLimit ? "red" : "black" }}>
                {p.stock} {p.stock <= p.lowStockLimit && "(Low)"}
              </td>
              <td>
                <button style={editButtonStyle} onClick={() => handleEdit(p)}>Edit</button>
                <button style={deleteButtonStyle} onClick={() => handleDelete(p._id)}>Delete</button>
                <button style={stockButtonStyle} onClick={() => handleStock(p._id, "in")}>Stock In</button>
                <button style={stockButtonStyle} onClick={() => handleStock(p._id, "out")}>Stock Out</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
