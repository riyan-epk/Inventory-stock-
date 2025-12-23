import React, { useEffect, useState } from "react";

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchSuppliers(); }, []);

  const fetchSuppliers = () =>
    fetch("http://localhost:5000/api/suppliers")
      .then(res => res.json())
      .then(setSuppliers);

  const handleSubmit = async e => {
    e.preventDefault();
    const url = editingId
      ? `http://localhost:5000/api/suppliers/${editingId}`
      : "http://localhost:5000/api/suppliers";
    const method = editingId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, contact }),
    });
    fetchSuppliers();
    setName(""); setContact(""); setEditingId(null);
  };

  const handleEdit = s => { setEditingId(s._id); setName(s.name); setContact(s.contact || ""); };
  const handleDelete = id => {
    if (!window.confirm("Delete this supplier?")) return;
    fetch(`http://localhost:5000/api/suppliers/${id}`, { method: "DELETE" })
      .then(fetchSuppliers);
  };

  // Styles
  const inputStyle = { padding: "8px", marginRight: "10px", borderRadius: "5px", border: "1px solid #ccc" };
  const buttonStyle = { padding: "8px 12px", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "500" };
  const addButtonStyle = { ...buttonStyle, background: "#10b981", color: "white" };
  const editButtonStyle = { ...buttonStyle, background: "#3b82f6", color: "white" };
  const deleteButtonStyle = { ...buttonStyle, background: "#ef4444", color: "white" };

  return (
    <div>
      <h2 style={{ marginBottom: "20px", fontSize: "28px" }}>Suppliers</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input
          style={inputStyle}
          type="text"
          placeholder="Supplier Name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="text"
          placeholder="Contact"
          value={contact}
          onChange={e => setContact(e.target.value)}
        />
        <button type="submit" style={addButtonStyle}>{editingId ? "Update" : "Add"} Supplier</button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "10px", overflow: "hidden" }}>
        <thead style={{ background: "#1f2937", color: "#fff" }}>
          <tr>
            <th style={{ padding: "12px" }}>Name</th>
            <th>Contact</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map(s => (
            <tr key={s._id} style={{ textAlign: "center", borderBottom: "1px solid #e5e7eb" }}>
              <td style={{ padding: "10px" }}>{s.name}</td>
              <td>{s.contact}</td>
              <td>
                <button style={editButtonStyle} onClick={() => handleEdit(s)}>Edit</button>
                <button style={deleteButtonStyle} onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
