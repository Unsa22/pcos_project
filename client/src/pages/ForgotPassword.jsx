import React, { useContext, useState } from "react";
import "../styles/ForgotPassword.css";
import { Context } from "../main";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const ForgotPassword = () => {
  const { isAuthenticated } = useContext(Context);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/user/password/forgot",
        { email },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pcos-forgot-container"
    >
     
      <motion.div 
        className="pcos-forgot-illustration"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <motion.div
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="pcos-illustration"
        >
          <svg viewBox="0 0 500 500" className="medical-icon">
           
            <path d="M250 150 Q350 180 350 250 Q350 320 250 350 Q150 320 150 250 Q150 180 250 150" 
                  fill="#fce4ec80" stroke="#ec407a" strokeWidth="3"/>
            <circle cx="200" cy="250" r="20" fill="#ec407a" stroke="#d81b60" strokeWidth="2"/>
            <circle cx="300" cy="250" r="20" fill="#ec407a" stroke="#d81b60" strokeWidth="2"/>
           
            <circle cx="220" cy="220" r="5" fill="#ab47bc"/>
            <circle cx="280" cy="230" r="5" fill="#ab47bc"/>
            <circle cx="240" cy="280" r="5" fill="#ab47bc"/>
            <circle cx="260" cy="200" r="5" fill="#ab47bc"/>
          </svg>
        </motion.div>
        <h3 className="illustration-text">PCOS Prediction Portal</h3>
        <p className="illustration-subtext">Your health journey starts here</p>
      </motion.div>

    
      <motion.div 
        className="pcos-forgot-form-container"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="pcos-forgot-header">
          <motion.h2
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
          >
            Reset Password
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Enter your email to receive password reset instructions
          </motion.p>
        </div>

        <form onSubmit={handleForgotPassword} className="pcos-forgot-form">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pcos-input-group"
          >
            <label htmlFor="email" className="pcos-input-label">Email Address</label>
            <div className="pcos-input-wrapper">
              <input
                id="email"
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pcos-forgot-input"
              />
              <span className="pcos-input-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ec407a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </span>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="pcos-forgot-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="pcos-spinner"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
              </motion.span>
            ) : (
              "Send Reset Link"
            )}
          </motion.button>
        </form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="pcos-forgot-footer"
        >
          <p>
            Remember your password?{" "}
            <a href="/auth" className="pcos-login-link">
              Sign in
            </a>
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default ForgotPassword;