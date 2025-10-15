import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";


const Dashboard = () => {
  const navigate = useNavigate();

  const [totalProducts, setTotalProducts] = useState(0);
  const [availableStock, setAvailableStock] = useState(0);
  const [lowStock, setLowStock] = useState(0);
  const [outOfStock, setOutOfStock] = useState(0);
  const [products, setProducts] = useState([
    { id: "P-001", category: "Beverages", name: "Coca-Cola 500ml" },
    { id: "P-002", category: "Snacks", name: "Lays Chips" },
    { id: "P-003", category: "Dairy", name: "Fresh Milk 1L" },
  ]);

  const [name, setName] = useState("John Doe");

  useEffect(() => {
    setTimeout(() => {
      setName("Alex");
    }, 1000);

    // Number animation
    const animateValue = (setter, target) => {
      let start = 0;
      const duration = 1500;
      const increment = target / (duration / 30);
      const interval = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(interval);
        } else {
          setter(Math.floor(start));
        }
      }, 30);
    };

    animateValue(setTotalProducts, 4892);
    animateValue(setAvailableStock, 2137);
    animateValue(setLowStock, 345);
    animateValue(setOutOfStock, 120);
  }, []);

  const getCategoryClass = (category) => {
    return category.toLowerCase().replace(/\s+/g, "-");
  };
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
            <li onClick={() => navigate("/profile")}>Profile</li>
            <li onClick={handleLogout}>Logout</li>
          </div>
        </ul>
      </div>

      {/* Content */}
      <div className="content">
        <div className="header">
          <div className="header-text">
            <h1>Hello, {name}!</h1>
            <p className="welcome-msg">Welcome to your dashboard 👋</p>
          </div>
    
        </div>

        {/* Cards */}
        <div className="card-container">
          <div className="card">
            <h3>Total Products</h3>
            <p className="value">{totalProducts}</p>
            <p className="change positive">
              +6.5% <span>from last week</span>
            </p>
          </div>

          <div className="card">
            <h3>Available Stock</h3>
            <p className="value">{availableStock}</p>
            <p className="change negative">
              -4.2% <span>from last week</span>
            </p>
          </div>

          <div className="card">
            <h3>Low Stock</h3>
            <p className="value">{lowStock}</p>
            <p className="change neutral">
              0% <span>same as last week</span>
            </p>
          </div>

          <div className="card">
            <h3>Out of Stock</h3>
            <p className="value">{outOfStock}</p>
            <p className="change negative">
              -2.1% <span>from last week</span>
            </p>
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
                    <th>ID</th>
                    <th>Category</th>
                    <th>Name</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length > 0 ? (
                    products.map((product, index) => (
                      <tr key={index}>
                        <td>{product.id}</td>
                        <td>
                          <span
                            className={`category-badge ${getCategoryClass(
                              product.category
                            )}`}
                          >
                            {product.category}
                          </span>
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
