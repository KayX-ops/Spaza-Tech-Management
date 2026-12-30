import React, { useState, useEffect } from "react";
import "./ProductsPage.css";
import { useNavigate } from "react-router-dom";

const empty = { code: "", name: "", supplier: "", expiryDate: "", quantity: "", price: "" };

const ProductsPage = ({ products, save, busy, dashboard }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState(empty);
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

  const handleAddProduct = async () => {
    const { code, name, supplier, expiryDate, quantity, price } = newProduct;
    if (Object.values(newProduct).some(value => !value.trim()) ||
        !Number.isInteger(+quantity) || +quantity < 0 || !(+price > 0)) {
      return showToast("Complete all fields with a valid price and whole stock quantity.", "error");
    }
    try {
      await save("products", "POST", {
        code: code.trim(), name: name.trim(), supplier: supplier.trim(),
        expiryDate, quantity: Number(quantity), price: Number(price)
      });
      setNewProduct(empty);
      closeAddModal();
      showToast("Product added successfully!", "success");
    } catch (e) { showToast(e.message, "error"); }
  };

  const handleRemoveProduct = async () => {
    const row = products.find(p => p.code === removeId.trim());
    if (!row) return showToast("No product found with that code.", "error");
    try {
      await save("products/" + row.productID, "DELETE");
      setRemoveId("");
      closeRemoveModal();
      showToast("Product removed successfully!", "success");
    } catch (e) { showToast(e.message, "error"); }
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

            <li onClick={handleLogout}>Exit</li>
          </div>
        </ul>
      </div>

      <div className="main-content">
        <div className="products-header-card">
          <div className="header-text">
            <h3>Manage Products</h3>
            <p>{dashboard.demo ? "Local demo · Temporary inventory" : "SQL Server · Saved inventory"}</p>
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
              <th>Code</th>
              <th>Supplier</th>
              <th>Name</th><th>Stock</th><th>Price</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product, index) => (
                <tr key={index}>
                  <td>{product.code}</td>
                  <td>{product.supplier}</td>
                  <td>{product.name}</td><td>{product.quantity}</td><td>R {product.price.toFixed(2)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", color: "#9ca3af" }}>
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
              {[
                ["code", "Product code", "text"], ["name", "Product name", "text"],
                ["supplier", "Supplier", "text"], ["quantity", "Quantity", "number"],
                ["price", "Price (R)", "number"], ["expiryDate", "Expiry date", "date"]
              ].map(([key, label, type]) => (
                <label key={key}>{label}
                  <input type={type} value={newProduct[key]} placeholder={label}
                    step={key === "price" ? "0.01" : undefined}
                    onChange={e => setNewProduct({ ...newProduct, [key]: e.target.value })} />
                </label>
              ))}
              <div className="modal-actions">
                <button className="save-btn" disabled={busy} onClick={handleAddProduct}>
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
                Enter Product code:
                <input
                  type="text"
                  placeholder="Enter product code"
                  value={removeId}
                  onChange={(e) => setRemoveId(e.target.value)}
                />
              </label>
              <div className="modal-actions">
                <button className="save-btn" disabled={busy} onClick={handleRemoveProduct}>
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
