import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required."],
    minLength: [10, "Title must contain at least 10 characters."],
    maxLength: [100, "Title cannot exceed 100 characters."],
  },
  description: {
    type: String,
    required: [true, "Description is required."],
    minLength: [20, "Description must contain at least 20 characters."],
    maxLength: [500, "Description cannot exceed 500 characters."],
  },
  content: {
    type: String,
    required: [true, "Content is required."],
    minLength: [50, "Content must contain at least 50 characters."],
  },
  imageUrl: {
    type: String,
    required: [true, "Image URL is required."],
  },
  tag: {
    type: String,
    required: [true, "Tag is required."],
  },
  authorName: {
    type: String,
    required: true,
  },
  author: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  status: {
    type: String,
    enum: ['public', 'private', 'pending', 'rejected'],
    default: 'pending',
  },
  // ✅ NEW FIELD: Stores what the user selected ('public' or 'private')
  intendedStatus: {
    type: String,
    enum: ['public', 'private'],
    default: 'public', 
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const Blog = mongoose.model("Blog", blogSchema);