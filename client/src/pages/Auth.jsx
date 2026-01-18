
import React, { useContext, useState } from "react";
import "../styles/Auth.css";
import { Context } from "../main";
import { Navigate } from "react-router-dom";
import Register from "../components/Register";
import Login from "../components/Login";

const Auth = () => {
  const { isAuthenticated } = useContext(Context);
  const [isLogin, setIsLogin] = useState(true);

  if (isAuthenticated) {
    return <Navigate to={"/"} />;
  }

  return (
    <div className="pcos-auth-container">
     
      <div className="pcos-auth-illustration">
        <div className="pcos-medical-graphic">
          <div className="pcos-ovary-shape">
            <div className="pcos-follicle"></div>
            <div className="pcos-follicle"></div>
          </div>
        </div>
        <h2>PCOcare</h2>
        <p>Your personalized health companion</p>
      </div>

      {/* Right Side - Auth Form */}
      <div className="pcos-auth-form-container">
        <div className="pcos-auth-header">
          <div className="pcos-logo-mobile">
            <span>♀</span> PCOS Predict
          </div>
          <h3>{isLogin ? "Welcome Back" : "Get Started"}</h3>
          <p>{isLogin ? "Sign in to continue your health journey" : "Create an account to begin"}</p>
        </div>

        <div className="pcos-auth-toggle">
          <button
            className={`pcos-toggle-btn ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={`pcos-toggle-btn ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        {isLogin ? <Login /> : <Register />}

        <div className="pcos-auth-footer">
          {isLogin ? (
            <p>
              Don't have an account?{" "}
              <button onClick={() => setIsLogin(false)} className="pcos-auth-switch">
                Sign up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button onClick={() => setIsLogin(true)} className="pcos-auth-switch">
                Sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;