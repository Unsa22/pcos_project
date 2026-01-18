import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Blogs from "./blogs";
import "../styles/blogCard.css";
import Footer from "../layout/Footer";
import Header from "../layout/Header";
import axios from "axios";
import { toast } from "react-toastify";

const BlogsPage = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/v1/blog/all",
          { withCredentials: true } 
        );
        setBlogs(data.blogs);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch blogs.");
        setBlogs([]);
      }
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === "All" || blog.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  const tags = ["All", "PCOS", "Menarche", "Menopause"];

  return (
    <div className="blogs-page-container">
      <Header />
      <div className="blogs-page-header">
        <h2 className="blogs-page-heading">All Blogs</h2>
        <input
          type="text"
          placeholder="Search blogs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-bar"
        />
        <div className="tag-buttons">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`tag-btn ${selectedTag === tag ? "active" : ""}`}
            >
              {tag}
            </button>
          ))}
        </div>
        <button
          className="write-blog-nav-button"
          onClick={() => navigate("/write")}
        >
          Write a Blog
        </button>
      </div>
      <div className="blogs-grid">
        {filteredBlogs.length === 0 ? (
          <p>No blogs found.</p>
        ) : (
          filteredBlogs.map((blog) => (
            <Blogs
              key={blog._id}
              id={blog._id}
              title={blog.title}
              date={new Date(blog.createdAt).toLocaleDateString()}
              description={blog.description}
              image={blog.imageUrl}
              status={blog.status}
            />
          ))
        )}
      </div>
      <Footer />
    </div>
  );
};

export default BlogsPage;