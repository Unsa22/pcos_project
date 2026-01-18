import React, { useContext, useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Auth from "./pages/Auth";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import OtpVerification from "./pages/OtpVerification";
import Pcos from "./pages/Pcos";
import Menarche from "./pages/Menarche";
import Menopause from "./pages/Menopause";
import BlogsPage from "./pages/BlogsPage";
import WriteBlog from "./pages/WriteBlog";
import BlogDetails from "./pages/BlogDetails";
import EditBlog from "./pages/EditBlog"; // Import EditBlog component

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { Context } from "./main";

import ChatbotOption from "./components/ChatbotOption";

// Ek wrapper component banate hain jisme hum location check karenge
const ChatbotWrapper = () => {
  const location = useLocation();

  // Jo routes pe chatbot chahiye unko array mein daal dete hain
  const allowedPaths = ["/", "/pcos", "/minarche", "/menopause", "/blogs"];

  // Check karte hain agar current path in allowedPaths mein hai ya nahi
  // Blogs ke andar blogs/:id bhi aata hai, toh startsWith use karenge for /blogs
  const showChatbot =
    allowedPaths.some((path) =>
      path === "/blogs" ? location.pathname.startsWith(path) : location.pathname === path
    );

  return showChatbot ? <ChatbotOption /> : null;
};

const App = () => {
  const { setIsAuthenticated, setUser } = useContext(Context);

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/v1/user/me", {
          withCredentials: true,
        });
        setUser(res.data.user);
        setIsAuthenticated(true);
      } catch (err) {
        setUser(null);
        setIsAuthenticated(false);
      }
    };

    getUser();
  }, [setIsAuthenticated, setUser]);

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/otp-verification/:email/:phone" element={<OtpVerification />} />
          <Route path="/password/forgot" element={<ForgotPassword />} />
          <Route path="/password/reset/:token" element={<ResetPassword />} />
          <Route path="/pcos" element={<Pcos />} />
          <Route path="/minarche" element={<Menarche />} />
          <Route path="/menopause" element={<Menopause />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/write" element={<WriteBlog />} />
          <Route path="/blogs/:id" element={<BlogDetails />} />
          <Route path="/edit/:id" element={<EditBlog />} /> {/* Add EditBlog route */}
        </Routes>

        <ChatbotWrapper /> {/* Chatbot icon sirf allowed pages pe */}

        <ToastContainer theme="colored" />
      </Router>
    </>
  );
};

export default App;
