import express from "express";
import {
  createBlog,
  deleteBlog,
  getAllBlogs,
  getSingleBlog,
  getMyBlogs,
  updateBlog,
  toggleBlogStatus,
  approveBlogFromEmail, 
  rejectBlogFromEmail   
} from "../controllers/blogController.js";
import { isAuthenticated, isAuthenticatedOptional } from "../middlewares/auth.js";

const router = express.Router();

router.post("/create", isAuthenticated, createBlog);
router.get("/all", isAuthenticatedOptional, getAllBlogs);
router.get("/myblogs", isAuthenticated, getMyBlogs);
router.get("/:id", getSingleBlog);
router.put("/:id", isAuthenticated, updateBlog);
router.put("/status/:id", isAuthenticated, toggleBlogStatus);
router.delete("/:id", isAuthenticated, deleteBlog);

router.get("/admin/approve/:id", approveBlogFromEmail);
router.get("/admin/reject/:id", rejectBlogFromEmail);

export default router;