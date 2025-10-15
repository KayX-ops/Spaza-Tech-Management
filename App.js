import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignupPage from "./Components/SignupPage";
import LoginPage from "./Components/LoginPage";
import ProductsPage from "./Components/ProductsPage";
import SalesPage from "./Components/SalesPage";
import Dashboard from "./Components/Dashboard";

function App() {
  return (
   <Router>
  <Routes>
    <Route path="/" element={<LoginPage />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/products" element={<ProductsPage />} />
    <Route path="/sales" element={<SalesPage />} />
  </Routes>
</Router>

  );
}


export default App;

