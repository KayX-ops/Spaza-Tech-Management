import React from "react";
import "./SignupPage.css";

const SignupPage = () => {
  return (
    <div className="container">
      {/* Left side */}
      <div className="left">
        <h2>Create your Account</h2>
      </div>

      {/* Right side */}
      <div className="right">
        <h2>Sign Up</h2>
        <input type="text" placeholder="First name" />
        <input type="text" placeholder="Last name" />
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />

        

        <button className="btn">Join us →</button>

        <label className="terms">
          <p>Already have an account?</p>
        </label>
        <a href="/login" className="social-btn apple">Login →</a>

       

      </div>
    </div>
  );
};

export default SignupPage;
