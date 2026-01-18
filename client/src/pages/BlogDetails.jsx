import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/blogDetailStyles.css";
import Footer from "../layout/Footer";
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../main";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useContext(Context);

  const [blog, setBlog] = useState(null);
  const [comment, setComment] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(`http://localhost:4000/api/v1/blog/${id}`, { withCredentials: true });
        setBlog(data.blog);
      } catch (error) {
        toast.error(error.response?.data?.message || "Blog not found or you don't have permission to view it.");
        setBlog(null);
        navigate("/blogs");
      }
    };
    fetchBlog();
  }, [id, navigate]);

  const handleCommentSubmit = () => {
    if (comment.trim() === "") {
      toast.error("Please write a comment before submitting.");
    } else {
      toast.success("Thank you for your comment!");
      setComment("");
    }
  };

  const handleDelete = async () => {
    try {
      const { data } = await axios.delete(`http://localhost:4000/api/v1/blog/${id}`, {
        withCredentials: true,
      });
      toast.success(data.message);
      navigate("/blogs");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete blog.");
    }
  };

  const handleToggleStatus = async () => {
    try {
      const { data } = await axios.put(`http://localhost:4000/api/v1/blog/status/${id}`, {}, { withCredentials: true });
      toast.success(data.message);
      setBlog(data.blog);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to toggle status.");
    }
  };

  if (!blog) {
    return <p className="loading-text">Loading Blog...</p>;
  }

  return (
    <div className="blog-page-wrapper">
      <div className="blog-details-container">
        <button className="back-btn" onClick={() => navigate("/blogs")}>Back to Blogs</button>
        <h2>{blog.title}</h2>
        <p className="blog-author">By {blog.authorName}</p>
        <p className="blog-date">{new Date(blog.createdAt).toLocaleDateString()}</p>
        <p className={`blog-status ${blog.status}`}>{blog.status}</p>
        
        {isAuthenticated && user && blog && user._id === blog.author && (
          <div className="author-actions">
            <button className="edit-btn" onClick={() => navigate(`/edit/${blog._id}`)}>Edit</button>
            <button className="delete-btn" onClick={handleDelete}>Delete</button>
            <button className="toggle-status-btn" onClick={handleToggleStatus}>
              Make {blog.status === 'public' ? 'Private' : 'Public'}
            </button>
          </div>
        )}

        <img src={`http://localhost:4000${blog.imageUrl}`} alt={blog.title} className="blog-image" />
        
        <p className="blog-description">{blog.description}</p>
        <div className="blog-content">
          <h3><b>Full Journey:</b></h3>
          <p>{blog.content}</p>
        </div>
        <div className="comment-section">
          <h3>Leave a Comment</h3>
          <textarea
            placeholder="Write your comment here..."
            className="comment-box"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
          <button className="submit-comment-btn" onClick={handleCommentSubmit}>Submit Comment</button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BlogDetails;