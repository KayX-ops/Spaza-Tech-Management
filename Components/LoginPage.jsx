// LoginPage.jsx
import React, { useState } from "react";
import "./LoginPage.css";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  // State to store input values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Default login credentials
  const defaultEmail = "ndlovumbalenhle06@gmail.com";
  const defaultPassword = "111111";

  const handleLogin = (e) => {
    e.preventDefault();

    // Check if input matches default credentials
    if (email === defaultEmail && password === defaultPassword) {
      setError(""); // clear error
      navigate("/products"); // redirect to products page
    } else {
      setError("Incorrect email or password");
    }
  };

  return (
    <div className="container">
      <div className="left">
        <h2>Welcome Back</h2>
      </div>

      <div className="right">
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="error">{error}</p>} {/* Display error */}
        <button className="btn" onClick={handleLogin}>
          Login →
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
