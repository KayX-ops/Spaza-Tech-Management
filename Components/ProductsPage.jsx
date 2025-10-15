import React, { useState, useEffect } from "react";
import "./ProductsPage.css";
import { useNavigate } from "react-router-dom";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ id: "", name: "", category: "" });
  const [removeId, setRemoveId] = useState("");
  const [toast, setToast] = useState({ message: "", type: "" });

  const navigate = useNavigate();

  // Toast auto-hide effect
  useEffect(() => {
    if (toast.message) {
      const timer = setTimeout(() => setToast({ message: "", type: "" }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const openAddModal = () => setIsAddModalOpen(true);
  const closeAddModal = () => setIsAddModalOpen(false);

  const openRemoveModal = () => setIsRemoveModalOpen(true);
  const closeRemoveModal = () => setIsRemoveModalOpen(false);

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const handleAddProduct = () => {
    if (!newProduct.id || !newProduct.name || !newProduct.category) {
      showToast("Please fill all fields!", "error");
      return;
    }

    if (products.some((p) => p.id === newProduct.id)) {
      showToast("Product ID already exists!", "error");
      return;
    }

    setProducts([...products, newProduct]);
    setNewProduct({ id: "", name: "", category: "" });
    closeAddModal();
    showToast("Product added successfully!", "success");
  };

  const handleRemoveProduct = () => {
    if (!removeId) {
      showToast("Please enter a product ID!", "error");
      return;
    }

    const exists = products.some((p) => p.id === removeId);
    if (!exists) {
      showToast("No product found with that ID!", "error");
      return;
    }

    const updatedProducts = products.filter((p) => p.id !== removeId);
    setProducts(updatedProducts);
    setRemoveId("");
    closeRemoveModal();
    showToast("Product removed successfully!", "success");
  };

  const handleLogout = () => {
    navigate("/"); // Redirects to LoginPage
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <h2 className="logo">Spaza Tech</h2>
        <span className="section-label">MENU</span>
        <ul className="menu">
          <li onClick={() => navigate("/dashboard")}>Dashboard</li>
          <li onClick={() => navigate("/products")} className="active">Products</li>
          <li onClick={() => navigate("/sales")}>Sales</li>
          <div style={{ marginTop: "auto" }}>
            <li onClick={() => navigate("/profile")}>Profile</li>
            <li onClick={handleLogout}>Logout</li>
          </div>
        </ul>
      </div>

      <div className="main-content">
        <div className="products-header-card">
          <div className="header-text">
            <h3>Manage Products</h3>
            <p>Add or remove products dynamically from your inventory table below.</p>
          </div>
          <div className="header-buttons">
            <button className="add-product-btn" onClick={openAddModal}>
              + Add Product
            </button>
            <button className="remove-product-btn" onClick={openRemoveModal}>
              − Remove Product
            </button>
          </div>
        </div>

        <table className="products-table">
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
                  <td>{product.category}</td>
                  <td>{product.name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" style={{ textAlign: "center", color: "#9ca3af" }}>
                  No products added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {isAddModalOpen && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>Add New Product</h3>
              <label>
                Product ID:
                <input
                  type="text"
                  placeholder="Enter product ID"
                  value={newProduct.id}
                  onChange={(e) => setNewProduct({ ...newProduct, id: e.target.value })}
                />
              </label>
              <label>
                Category:
                <input
                  type="text"
                  placeholder="Enter category"
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                />
              </label>
              <label>
                Product Name:
                <input
                  type="text"
                  placeholder="Enter product name"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                />
              </label>
              <div className="modal-actions">
                <button className="save-btn" onClick={handleAddProduct}>
                  Save
                </button>
                <button className="cancel-btn" onClick={closeAddModal}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {isRemoveModalOpen && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>Remove Product</h3>
              <label>
                Enter Product ID:
                <input
                  type="text"
                  placeholder="Enter product ID"
                  value={removeId}
                  onChange={(e) => setRemoveId(e.target.value)}
                />
              </label>
              <div className="modal-actions">
                <button className="save-btn" onClick={handleRemoveProduct}>
                  Remove
                </button>
                <button className="cancel-btn" onClick={closeRemoveModal}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {toast.message && (
          <div className={`toast ${toast.type}`}>{toast.message}</div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
