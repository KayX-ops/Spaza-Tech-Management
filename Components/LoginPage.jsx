// LoginPage.jsx
import React from "react";
import "./LoginPage.css";
import { useNavigate } from "react-router-dom";

const LoginPage = ({ demo }) => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="left">
        <h2>Welcome Back</h2>
      </div>

      <div className="right">
        <h2>Spaza Tech Management</h2>
        <p>{demo ? "Local demo · Changes reset when the server stops." : "Local SQL Server · Changes are saved to your database."}</p>
        <p style={{margin: "16px 0"}}>Development access only. No account required.</p>
        <button className="btn" onClick={() => navigate("/products")}>
          Open inventory →
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
