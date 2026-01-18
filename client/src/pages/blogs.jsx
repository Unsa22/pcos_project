import React from "react";
import "../styles/blogCard.css";
import { Link } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';

function Blogs({ title, date, description, image, id, status }) {
  return (
    <Link to={`/blogs/${id}`} className="blog-card-link">
      <div className="blog-card">
        
        {image && <img src={`http://localhost:4000${image}`} alt={title} className="blog-card-image" />}
        
        <div className="blog-card-header">
          <h3 className="blog-title">{title}</h3>
          {status === 'private' && <i className="fas fa-lock private-icon" title="Private Blog"></i>}
        </div>
        {date && <span className="blog-date">{date}</span>}
        <p className="blog-description">{description.substring(0, 100)}...</p>
      </div>
    </Link>
  );
}

export default Blogs;