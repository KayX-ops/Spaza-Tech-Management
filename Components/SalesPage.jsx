import React, { useState, useEffect } from "react";
import "./SalesPage.css";
import { Link } from "react-router-dom";

function SalesPage({ sales, products, save, busy, dashboard }) {
  const [showModal, setShowModal] = useState(false);
  const [productID, setProductID] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [toast, setToast] = useState(null);
  const selected = products.find(row => row.productID === Number(productID));
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
  const units = sales.reduce((sum, sale) => sum + sale.quantity, 0);
  const handleAddSale = () => setShowModal(true);
  const handleSaveSale = async () => {
    if (!selected || !Number.isInteger(+quantity) || +quantity <= 0) {
      return setToast({type: "error", message: "Choose a product and a positive whole quantity."});
    }
    try {
      await save("sales", "POST", { productID: selected.productID, quantity: Number(quantity) });
      setProductID("");
      setQuantity("1");
      setShowModal(false);
      setToast({type: "success", message: "Sale recorded."});
    } catch (e) { setToast({type: "error", message: e.message}); }
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">Spaza Tech</h2>
        <span className="section-label">MENU</span>
        <ul className="menu">
          <li>
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
          </li>
          <li>
            <Link to="/products" className="nav-link">Products</Link>
          </li>
          <li className="active">
            <Link to="/sales" className="nav-link">Sales</Link>
          </li>

          

          <li>
            <Link to="/" className="nav-link">Exit</Link>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h2>Sales Overview</h2>

        <div className="sales-header-card">
          <div className="header-text">
            <h3>Sales Summary</h3>
            <p>{dashboard.demo ? "Local demo · Temporary sales" : "SQL Server · Saved sales"}</p>
          </div>
          <div className="header-buttons">
            <button className="add-sale-btn" onClick={handleAddSale}>
              + Add Sale
            </button>
          </div>
        </div>

        {/* Analytics Cards */}
        <div className="analytics-grid">
          <div className="analytics-card"><h4>Total Revenue</h4><p>R {totalRevenue.toFixed(2)}</p></div>
          <div className="analytics-card"><h4>Completed Sales</h4><p>{dashboard.totalSales}</p></div>
          <div className="analytics-card"><h4>Units Sold</h4><p>{units}</p></div>
          <div className="analytics-card"><h4>Average Sale</h4><p>R {sales.length ? (totalRevenue / sales.length).toFixed(2) : "0.00"}</p></div>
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
                  <th>Product</th>
                  <th>Total</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                {sales.map((sale) => (
                  <tr key={sale.saleID}>
                    <td>{new Date(sale.saleDate).toLocaleDateString("en-ZA")}</td>
                    <td>{sale.product?.name ?? sale.productID}</td>
                    <td>R {sale.totalAmount.toFixed(2)}</td>
                    <td>{sale.quantity}</td>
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
            <label>Product
              <select value={productID} onChange={e => setProductID(e.target.value)}>
                <option value="">Select a product</option>
                {products.map(p => <option key={p.productID} value={p.productID}>
                  {p.code} · {p.name} ({p.quantity} available)
                </option>)}
              </select>
            </label>
            <label>Quantity
              <input type="number" min="1" value={quantity} onChange={e => setQuantity(e.target.value)} />
            </label>
            <p>Total R {((selected?.price ?? 0) * Number(quantity)).toFixed(2)}</p>
            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="save-btn" disabled={busy} onClick={handleSaveSale}>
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
