import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/writeBlog.css";
import axios from "axios";
import { toast } from "react-toastify";

const EditBlog = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [tag, setTag] = useState("PCOS");
  const [status, setStatus] = useState("public");

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchBlogData = async () => {
        try {
            const { data } = await axios.get(`http://localhost:4000/api/v1/blog/${id}`, { withCredentials: true });
            setTitle(data.blog.title);
            setDescription(data.blog.description);
            setContent(data.blog.content);
            setTag(data.blog.tag);
            setStatus(data.blog.status);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch blog data.");
            navigate("/blogs");
        }
    };
    fetchBlogData();
  }, [id, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("content", content);
    formData.append("tag", tag);
    formData.append("status", status);
    if (image) {
      formData.append("image", image);
    }

    try {
      const { data } = await axios.put(
        `http://localhost:4000/api/v1/blog/${id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success(data.message);
      navigate(`/blogs/${id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update blog.");
    }
  };

  return (
    <div className="write-blog-container">
      <h2 className="write-blog-heading">Edit Your Blog</h2>
      <button
        type="button"
        className="back-button"
        onClick={() => navigate(`/blogs/${id}`)}
      >
        ← Back to Blog
      </button>
      <form className="write-blog-form" onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          accept="image/*"
        />
        <textarea
          placeholder="Short Description (for preview)..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <textarea
          placeholder="Full Blog Content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          className="blog-content-textarea"
        />
        <div className="form-row">
          <div className="form-group-half">
            <label htmlFor="tag-select">Category</label>
            <select id="tag-select" value={tag} onChange={(e) => setTag(e.target.value)} required>
              <option value="PCOS">PCOS</option>
              <option value="Nutrition">Nutrition</option>
              <option value="Menarche">Menarche</option>
              <option value="Menopause">Menopause</option>
            </select>
          </div>
          <div className="form-group-half">
            <label htmlFor="status-select">Visibility</label>
            <select id="status-select" value={status} onChange={(e) => setStatus(e.target.value)} required>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>
        </div>
        <button type="submit">Update Blog</button>
      </form>
    </div>
  );
};

export default EditBlog;
