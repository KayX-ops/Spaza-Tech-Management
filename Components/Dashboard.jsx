import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";


const Dashboard = ({ products, dashboard }) => {
  const navigate = useNavigate();
  const availableStock = products.reduce((sum, row) => sum + row.quantity, 0);
  const outOfStock = products.filter(row => row.quantity === 0).length;

   const handleLogout = () => {
    navigate("/"); // Redirects to LoginPage
  };
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">Spaza Tech</h2>
        <span className="section-label">MENU</span>
        <ul className="menu">
          <li onClick={() => navigate("/dashboard")}className="active">Dashboard</li>
          <li onClick={() => navigate("/products")} >Products</li>
          <li onClick={() => navigate("/sales")}>Sales</li>

          <div style={{ marginTop: "auto" }}>

            <li onClick={handleLogout}>Exit</li>
          </div>
        </ul>
      </div>

      {/* Content */}
      <div className="content">
        <div className="header">
          <div className="header-text">
            <h1>Inventory dashboard</h1>
            <p className="welcome-msg">{dashboard.demo ? "Local demo" : "SQL Server"}</p>
          </div>
    
        </div>

        {/* Cards */}
        <div className="card-container">
          <div className="card">
            <h3>Total Products</h3>
            <p className="value">{dashboard.totalProducts}</p>

          </div>

          <div className="card">
            <h3>Available Stock</h3>
            <p className="value">{availableStock}</p>

          </div>

          <div className="card">
            <h3>Expiring in 3 days</h3>
            <p className="value">{dashboard.expiringSoon}</p>

          </div>

          <div className="card">
            <h3>Out of Stock</h3>
            <p className="value">{outOfStock}</p>

          </div>
        </div>

        {/* Product Table */}
        <div className="table-section">
          <div className="table-header">
            <h2>Product Inventory</h2>
            <p className="table-subtitle">
              A quick overview of your latest products in stock.
            </p>
          </div>

          <div className="table-card">
            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Stock</th>
                    <th>Name</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length > 0 ? (
                    products.map((product, index) => (
                      <tr key={index}>
                        <td>{product.code}</td>
                        <td>
                          {product.quantity}
                        </td>
                        <td>{product.name}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3">
                        <div className="table-empty-state">
                          <p>No products available.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
