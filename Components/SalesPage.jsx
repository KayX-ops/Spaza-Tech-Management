import React, { useState, useEffect } from "react";
import "./SalesPage.css";
import { Link } from "react-router-dom";

const sampleSales = [
  { id: 1, date: "2025-10-01", customer: "John Smith", total: 250, status: "Completed" },
  { id: 2, date: "2025-10-03", customer: "Emma Brown", total: 430, status: "Pending" },
  { id: 3, date: "2025-10-05", customer: "Lucas Green", total: 310, status: "Completed" },
  { id: 4, date: "2025-10-07", customer: "Sophia Wilson", total: 185, status: "Cancelled" },
];

function SalesPage() {
  const [sales, setSales] = useState(sampleSales);
  const [showModal, setShowModal] = useState(false);
  const [newSale, setNewSale] = useState({ date: "", customer: "", total: "", status: "Pending" });
  const [toast, setToast] = useState(null);

  const totalRevenue = sales
    .filter((s) => s.status === "Completed")
    .reduce((sum, s) => sum + s.total, 0);
  const completedSales = sales.filter((s) => s.status === "Completed").length;
  const pendingSales = sales.filter((s) => s.status === "Pending").length;
  const cancelledSales = sales.filter((s) => s.status === "Cancelled").length;

  const handleAddSale = () => setShowModal(true);

  const handleSaveSale = () => {
    if (!newSale.date || !newSale.customer || !newSale.total) {
      setToast({ type: "error", message: "All fields are required!" });
      return;
    }
    const newId = sales.length + 1;
    setSales([...sales, { ...newSale, id: newId }]);
    setNewSale({ date: "", customer: "", total: "", status: "Pending" });
    setShowModal(false);
    setToast({ type: "success", message: "Sale added successfully!" });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Percentages for visualization bars
  const revenuePercent = Math.min((totalRevenue / 2000) * 100, 100);
  const completedPercent = Math.min((completedSales / 10) * 100, 100);
  const pendingPercent = Math.min((pendingSales / 10) * 100, 100);
  const cancelledPercent = Math.min((cancelledSales / 10) * 100, 100);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">Spaza Tech</h2>
        <span className="section-label">MENU</span>
        <ul className="menu">
          <li>
            <Link to="/" className="nav-link">Dashboard</Link>
          </li>
          <li>
            <Link to="/products" className="nav-link">Products</Link>
          </li>
          <li className="active">
            <Link to="/sales" className="nav-link">Sales</Link>
          </li>

          
          <li>
            <Link to="/profile" className="nav-link">Profile</Link>
          </li>
          <li>
            <Link to="/" className="nav-link">Logout</Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h2>Sales Overview</h2>

        <div className="sales-header-card">
          <div className="header-text">
            <h3>Sales Summary</h3>
            <p>Monitor sales, performance, and revenue trends.</p>
          </div>
          <div className="header-buttons">
            <button className="add-sale-btn" onClick={handleAddSale}>
              + Add Sale
            </button>
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="analytics-grid">
          <div className="analytics-card">
            <h4>Total Revenue</h4>
            <p>R {totalRevenue.toLocaleString()}</p>
            <div className="bar-container">
              <div className="bar-fill" style={{ width: `${revenuePercent}%` }}></div>
            </div>
          </div>
          <div className="analytics-card">
            <h4>Completed Sales</h4>
            <p>{completedSales}</p>
            <div className="bar-container">
              <div className="bar-fill completed" style={{ width: `${completedPercent}%` }}></div>
            </div>
          </div>
          <div className="analytics-card">
            <h4>Pending Orders</h4>
            <p>{pendingSales}</p>
            <div className="bar-container">
              <div className="bar-fill pending" style={{ width: `${pendingPercent}%` }}></div>
            </div>
          </div>
          <div className="analytics-card">
            <h4>Cancelled</h4>
            <p>{cancelledSales}</p>
            <div className="bar-container">
              <div className="bar-fill cancelled" style={{ width: `${cancelledPercent}%` }}></div>
            </div>
          </div>
        </div>

        {/* Sales Table */}
        <div className="table-wrapper">
          {sales.length === 0 ? (
            <div className="table-empty-state">No sales records yet.</div>
          ) : (
            <table className="sales-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((sale) => (
                  <tr key={sale.id}>
                    <td>{sale.date}</td>
                    <td>{sale.customer}</td>
                    <td>R {sale.total.toLocaleString()}</td>
                    <td>
                      <span className={`status-badge ${sale.status.toLowerCase()}`}>
                        {sale.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Sale</h3>
            <label>
              Date:
              <input
                type="date"
                value={newSale.date}
                onChange={(e) => setNewSale({ ...newSale, date: e.target.value })}
              />
            </label>
            <label>
              Customer Name:
              <input
                type="text"
                placeholder="Enter customer"
                value={newSale.customer}
                onChange={(e) => setNewSale({ ...newSale, customer: e.target.value })}
              />
            </label>
            <label>
              Total Amount (R):
              <input
                type="number"
                placeholder="Enter total"
                value={newSale.total}
                onChange={(e) => setNewSale({ ...newSale, total: e.target.value })}
              />
            </label>
            <label>
              Status:
              <select
                value={newSale.status}
                onChange={(e) => setNewSale({ ...newSale, status: e.target.value })}
              >
                <option>Pending</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
            </label>

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="save-btn" onClick={handleSaveSale}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </div>
  );
}

export default SalesPage;
