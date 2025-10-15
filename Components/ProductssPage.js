import React, { useState, useEffect } from "react";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // USE PORT 7149 (YOUR ACTUAL PORT)
  useEffect(() => {
    fetch("https://localhost:7149/api/products")
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
        console.log(" Success! Data from database:", data);
      })
      .catch(error => {
        console.error(" Failed to connect:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ padding: '20px', fontSize: '18px' }}>🔄 Loading products from database...</div>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🛒 SpazaTech - Live Database Connection</h1>
      <p>✅ Connected to SQL Server via ASP.NET API</p>
      
      {products.length === 0 ? (
        <p>No products found in database.</p>
      ) : (
        <div>
          <h2>Products from YOUR Database:</h2>
          <div style={{ display: 'grid', gap: '15px', marginTop: '20px' }}>
            {products.map(product => (
              <div key={product.productID} style={{
                border: '1px solid #ccc',
                padding: '15px',
                borderRadius: '8px',
                background: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>{product.name}</h3>
                <p><strong>Code:</strong> {product.code}</p>
                <p><strong>Price:</strong> R{product.price}</p>
                <p><strong>Quantity:</strong> {product.quantity}</p>
                <p><strong>Supplier:</strong> {product.supplier}</p>
                <p><strong>Expires:</strong> {new Date(product.expiryDate).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsPage;