import React, { useEffect, useState, useContext } from "react";
import '@fortawesome/fontawesome-free/css/all.min.css';
import "../styles/header.css";

import image from "../assets/PCOcare_logo.png";
import { Link, useNavigate } from "react-router-dom";

import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isAuthenticated, setIsAuthenticated, setUser } = useContext(Context);
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const logoutHandler = async () => {
        try {
            const { data } = await axios.get("http://localhost:4000/api/v1/user/logout", {
                withCredentials: true,
            });
            toast.success(data.message);
            setUser(null);
            setIsAuthenticated(false);
            navigate("/auth");
        } catch (error) {
            toast.error(error.response?.data?.message || "Logout failed");
        }
    };

    return (
        <div>
            <nav className={`navbar ${isMenuOpen ? 'show' : ''}`}>
                <div className="content">
                    <div className="logo">
                        <img src={image} alt="Logo" />
                    </div>

                    <ul className="menu-list">
                        <div className="icon cancel-btn" onClick={toggleMenu}>
                            <li><i className="fas fa-times"></i></li>
                        </div>
                        <li><a href="/">Home</a></li>
                        <li><a href="/pcos">Pcos</a></li>
                        <li><a href="/menopause">Menopause</a></li>
                        <li><a href="/minarche">Menarche</a></li>
                        <li><a href="/blogs">Write Blog</a></li>
                        {isAuthenticated && (
                            <li>
                                <button onClick={logoutHandler} className="logout-btn">
                                    Logout
                                </button>
                            </li>
                        )}
                    </ul>
                    <div className="icon menu-btn" onClick={toggleMenu}>
                        <i className="fas fa-bars"></i>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Header;

 

    