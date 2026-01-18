import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/writeBlog.css";
import axios from "axios";
import { toast } from "react-toastify";

const WriteBlog = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [tag, setTag] = useState("PCOS");
  const [status, setStatus] = useState("public"); // Default to public
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("content", content);
    formData.append("tag", tag);
    formData.append("status", status); // 'public' or 'private'
    if (image) {
      formData.append("image", image);
    }

    try {
      await axios.post(
        "http://localhost:4000/api/v1/blog/create",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      
      // Message now always says submitted for approval
      if (status === "private") {
        toast.success("Private Blog submitted for Approval!");
      } else {
        toast.success("Public Blog submitted for Approval!");
      }
      
      navigate("/blogs");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create blog.");
    }
  };

  return (
    <div className="write-blog-container">
      <h2 className="write-blog-heading">Write a Blog</h2>
      <button
        type="button"
        className="back-button"
        onClick={() => navigate("/blogs")}
      >
        ← Back to Blogs
      </button>
      <form className="write-blog-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <div
  className="fake-file-input"
  onClick={() => document.getElementById("blogImage").click()}
>
  {image ? image.name : "Choose image for blog (jpg, png, jpeg)"}
</div>

<input
  type="file"
  id="blogImage"
  onChange={(e) => setImage(e.target.files[0])}
  accept="image/*"
  required
  hidden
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

        <button type="submit">
          Submit for Approval
        </button>
      </form>
    </div>
  );
};

export default WriteBlog;