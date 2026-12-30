import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./Components/LoginPage";
import ProductsPage from "./Components/ProductsPage";
import SalesPage from "./Components/SalesPage";
import Dashboard from "./Components/Dashboard";
import { api } from "./api";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function refresh() {
    setError("");
    try {
      const [products, sales, dashboard] = await Promise.all([
        api("products"), api("sales"), api("sales/dashboard")
      ]);
      setData({ products, sales, dashboard });
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => { refresh(); }, []);

  async function save(...args) {
    setBusy(true);
    try {
      await api(...args);
      await refresh();
    } finally {
      setBusy(false);
    }
  }

  if (error) return <div role="alert" style={{ background: "white", padding: 24 }}>
    Could not refresh the shop. {error} <button onClick={refresh}>Reload records</button>
  </div>;
  if (!data) return <p style={{color: "white"}}>Loading inventory…</p>;
  const shop = { ...data, save, busy };
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage demo={data.dashboard.demo} />} />
        <Route path="/dashboard" element={<Dashboard {...shop} />} />
        <Route path="/products" element={<ProductsPage {...shop} />} />
        <Route path="/sales" element={<SalesPage {...shop} />} />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </Router>
  );
}
