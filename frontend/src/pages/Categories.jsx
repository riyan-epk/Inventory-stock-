import React, { useEffect, useState } from "react";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = () =>
    fetch("http://localhost:5000/api/categories")
      .then(res => res.json())
      .then(setCategories);

  const handleSubmit = async e => {
    e.preventDefault();
    const url = editingId
      ? `http://localhost:5000/api/categories/${editingId}`
      : "http://localhost:5000/api/categories";
    const method = editingId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    fetchCategories();
    setName(""); setEditingId(null);
  };

  const handleEdit = c => { setEditingId(c._id); setName(c.name); };
  const handleDelete = id => {
    if (!window.confirm("Delete this category?")) return;
    fetch(`http://localhost:5000/api/categories/${id}`, { method: "DELETE" })
      .then(fetchCategories);
  };

  // Styles
  const inputStyle = { padding: "8px", marginRight: "10px", borderRadius: "5px", border: "1px solid #ccc" };
  const buttonStyle = { padding: "8px 12px", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "500" };
  const addButtonStyle = { ...buttonStyle, background: "#10b981", color: "white" };
  const editButtonStyle = { ...buttonStyle, background: "#3b82f6", color: "white" };
  const deleteButtonStyle = { ...buttonStyle, background: "#ef4444", color: "white" };

  return (
    <div>
      <h2 style={{ marginBottom: "20px", fontSize: "28px" }}>Categories</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input
          style={inputStyle}
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <button type="submit" style={addButtonStyle}>{editingId ? "Update" : "Add"} Category</button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "10px", overflow: "hidden" }}>
        <thead style={{ background: "#1f2937", color: "#fff" }}>
          <tr>
            <th style={{ padding: "12px" }}>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c._id} style={{ textAlign: "center", borderBottom: "1px solid #e5e7eb" }}>
              <td style={{ padding: "10px" }}>{c.name}</td>
              <td>
                <button style={editButtonStyle} onClick={() => handleEdit(c)}>Edit</button>
                <button style={deleteButtonStyle} onClick={() => handleDelete(c._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
