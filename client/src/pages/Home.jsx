import React, { useContext, useEffect, useState } from "react";
import Hero from "../components/Hero";
import { Context } from "../main";
import { Navigate } from "react-router-dom";
import Footer from "../layout/Footer";
import Header from "../layout/Header";
import Blogs from "./blogs";
import axios from "axios";
import { toast } from "react-toastify";

const Home = () => {
  const { isAuthenticated } = useContext(Context);
  const [myBlogs, setMyBlogs] = useState([]);
  const [pcosBlogs, setPcosBlogs] = useState([]);
  const [menarcheBlogs, setMenarcheBlogs] = useState([]);
  const [menopauseBlogs, setMenopauseBlogs] = useState([]);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/api/v1/blog/myblogs", { withCredentials: true });
        setMyBlogs(data.blogs);
      } catch (error) {
        setMyBlogs([]);
        toast.error(error.response?.data?.message || "Failed to fetch your blogs.");
      }
    };

    const fetchAllBlogs = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/api/v1/blog/all");
        setPcosBlogs(data.blogs.filter(blog => blog.tag === "PCOS").slice(0, 2));
        setMenarcheBlogs(data.blogs.filter(blog => blog.tag === "Menarche").slice(0, 2));
        setMenopauseBlogs(data.blogs.filter(blog => blog.tag === "Menopause").slice(0, 2));
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch blogs.");
      }
    };

    if (isAuthenticated) {
      fetchMyBlogs();
      fetchAllBlogs();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <Navigate to={"/auth"} />;
  }

  return (
    <div className="pcos-home">
      <Header />
      <main className="pcos-main">
        <Hero />
        <section className="blogs-section my-blogs">
          <h2 className="section-title">My Blogs</h2>
          <div className="blogs-grid">
            {myBlogs.length > 0 ? (
              myBlogs.slice(0, 2).map((blog) => (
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
            ) : (
              <p>You haven't created any blogs yet.</p>
            )}
          </div>
        </section>
        <section className="blogs-section pcos-blogs">
          <h2 className="section-title">Related to PCOS</h2>
          <div className="blogs-grid">
            {pcosBlogs.length > 0 ? (
              pcosBlogs.map((blog) => (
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
            ) : (
              <p>No blogs on this topic yet.</p>
            )}
          </div>
        </section>
        <section className="blogs-section menarche-blogs">
          <h2 className="section-title">Related to Menarche</h2>
          <div className="blogs-grid">
            {menarcheBlogs.length > 0 ? (
              menarcheBlogs.map((blog) => (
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
            ) : (
              <p>No blogs on this topic yet.</p>
            )}
          </div>
        </section>
        <section className="blogs-section menopause-blogs">
          <h2 className="section-title">Related to Menopause</h2>
          <div className="blogs-grid">
            {menopauseBlogs.length > 0 ? (
              menopauseBlogs.map((blog) => (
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
            ) : (
              <p>No blogs on this topic yet.</p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
