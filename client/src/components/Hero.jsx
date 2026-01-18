import React, { useContext } from "react";
import "../styles/Hero.css";
import { Context } from "../main";

const Hero = () => {
  const { user } = useContext(Context);

  return (
    <div className="hero-section">
      <div className="welcome-box">
        <h4>Hello, <span>{user ? user.name : "Developer"}</span></h4>
        <p>Welcome to your personalized dashboard</p>
      </div>
    </div>
  );
};

export default Hero;

