import React, { useState } from "react";
import "./Signin.css";

const Signin = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="container">
      <div className="signin-box">
        <h4>Email</h4>
        <input type="email" placeholder="" />

        <h4>Password</h4>
        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder=""
          />
          <span
            className="eye"
            onClick={() => setShowPassword(!showPassword)}
          >
            👁️
          </span>
        </div>

        <button>Sign In</button>

        <p className="forgot">Forgot password?</p>

        <p className="signup-text">
          Don’t have an account? <span>Create an account</span>
        </p>
      </div>
    </div>
  );
};

export default Signin;