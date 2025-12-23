import React from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Suppliers from "./pages/Suppliers";

export default function App() {
  const sidebarStyle = {
    width: "220px",
    background: "#1f2937", // dark gray
    color: "#fff",
    padding: "20px",
    minHeight: "100vh",
  };

  const linkStyle = {
    display: "block",
    color: "#fff",
    textDecoration: "none",
    padding: "10px 0",
    fontWeight: "500",
    borderRadius: "5px",
  };

  const activeLink = { background: "#4b5563" };

  const mainStyle = { flex: 1, padding: "20px", background: "#f3f4f6" };

  return (
    <BrowserRouter>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <nav style={sidebarStyle}>
          <h2 style={{ marginBottom: "20px" }}>Inventory Dashboard</h2>
          <NavLink to="/" style={({ isActive }) => isActive ? { ...linkStyle, ...activeLink } : linkStyle}>
            Products
          </NavLink>
          <NavLink to="/categories" style={({ isActive }) => isActive ? { ...linkStyle, ...activeLink } : linkStyle}>
            Categories
          </NavLink>
          <NavLink to="/suppliers" style={({ isActive }) => isActive ? { ...linkStyle, ...activeLink } : linkStyle}>
            Suppliers
          </NavLink>
        </nav>

        <main style={mainStyle}>
          <Routes>
            <Route path="/" element={<Products />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/suppliers" element={<Suppliers />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
