import { Blog } from "../models/blogModel.js";
import { catchAsyncError } from "../middlewares/catchAsyncError.js";
import ErrorHandler from "../middlewares/error.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { sendEmail } from "../utils/sendEmail.js"; 

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. CREATE BLOG
export const createBlog = catchAsyncError(async (req, res, next) => {
  if (!req.files || Object.keys(req.files).length === 0) {
    return next(new ErrorHandler("Image is required", 400));
  }

  const { image } = req.files;
  const { title, description, content, tag, status = 'public' } = req.body; 

  if (!title || !description || !content || !tag) {
    return next(new ErrorHandler("Please fill all the fields", 400));
  }

  const uploadDir = path.resolve(__dirname, "../uploads");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
  const imageName = uniqueSuffix + "-" + image.name;
  const uploadPath = path.join(uploadDir, imageName);

  image.mv(uploadPath, async (err) => {
    if (err) {
      console.error("File upload error:", err);
      return next(new ErrorHandler("Error uploading file", 500));
    }
    try {
      // Always pending initially
      const newBlog = await Blog.create({
        title,
        description,
        content,
        imageUrl: `/uploads/${imageName}`,
        tag,
        status: 'pending',          
        intendedStatus: status,     
        author: req.user._id,
        authorName: req.user.name,
      });

      // Email Logic (Always runs)
      const serverUrl = `${req.protocol}://${req.get("host")}`; 
      const approveLink = `${serverUrl}/api/v1/blog/admin/approve/${newBlog._id}`;
      const rejectLink = `${serverUrl}/api/v1/blog/admin/reject/${newBlog._id}`;
      
      const adminEmails = process.env.ADMIN_EMAILS || process.env.SMTP_MAIL; 
      const typeLabel = status === 'private' ? "PRIVATE (Draft)" : "PUBLIC";

      const emailMessage = `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #c2185b;">New Blog Pending Approval</h2>
          <p><strong>From Author:</strong> ${req.user.name} (${req.user.email})</p>
          <p><strong>Title:</strong> ${title}</p>
          <p><strong>Requested Visibility:</strong> <span style="color: blue; font-weight: bold;">${typeLabel}</span></p>
          <hr/>
          <h3>Full Blog Content:</h3>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; white-space: pre-wrap;">
            ${content}
          </div>
          <hr/>
          <div style="margin-top: 20px;">
            <a href="${approveLink}" style="background-color: #4CAF50; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin-right: 15px; font-weight: bold;">Approve</a>
            <a href="${rejectLink}" style="background-color: #f44336; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reject</a>
          </div>
        </div>
      `;

      try {
        await sendEmail({
          email: adminEmails, 
          subject: `Action Required: New ${typeLabel} Blog from ${req.user.name}`,
          message: emailMessage,
          userEmail: req.user.email,
          userName: req.user.name
        });
        console.log(`✅ Approval email sent for ${typeLabel} blog!`);
      } catch (emailError) {
        console.error("❌ Error sending email:", emailError);
      }

      res.status(201).json({
        success: true,
        message: "Blog submitted! Waiting for admin approval.",
        blog: newBlog,
      });

    } catch (dbError) {
      console.error("Database Error:", dbError);
      return next(new ErrorHandler("Error saving blog to database", 500));
    }
  });
});

// 2. APPROVE BLOG
export const approveBlogFromEmail = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const blog = await Blog.findById(id);

  if (!blog) {
    return res.status(404).send("<h1>Blog not found or already deleted.</h1>");
  }

  if (blog.status === 'public' || (blog.status === 'private' && blog.intendedStatus === 'private')) {
     return res.status(200).send("<h1>Blog is already approved.</h1>");
  }

  const finalStatus = blog.intendedStatus || 'public';
  blog.status = finalStatus;
  await blog.save();

  res.status(200).send(`
    <html>
      <body style="text-align: center; padding-top: 50px; font-family: sans-serif;">
        <h1 style="color: green;">✅ Blog Approved Successfully!</h1>
        <p>The blog <strong>"${blog.title}"</strong> has been approved.</p>
        <p>Current Status: <strong>${finalStatus.toUpperCase()}</strong></p>
        <button onclick="window.close()" style="padding: 10px 20px; cursor: pointer; margin-top: 20px;">Close Window</button>
      </body>
    </html>
  `);
});

// 3. REJECT BLOG
export const rejectBlogFromEmail = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const blog = await Blog.findById(id);

  if (!blog) {
    return res.status(404).send("<h1>Blog not found.</h1>");
  }

  blog.status = "rejected";
  await blog.save();

  res.status(200).send(`
    <html>
      <body style="text-align: center; padding-top: 50px; font-family: sans-serif;">
        <h1 style="color: red;">❌ Blog Rejected.</h1>
        <p>The blog <strong>"${blog.title}"</strong> has been marked as rejected.</p>
        <button onclick="window.close()" style="padding: 10px 20px; cursor: pointer; margin-top: 20px;">Close Window</button>
      </body>
    </html>
  `);
});

// 4. UPDATE BLOG
export const updateBlog = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  let blog = await Blog.findById(id);
  if (!blog) {
    return next(new ErrorHandler("Blog not found", 404));
  }
  if (blog.author.toString() !== req.user._id.toString()) {
    return next(
      new ErrorHandler("You are not authorized to update this blog", 403)
    );
  }

  const { title, description, content, tag, status } = req.body;
  let imageUrl = blog.imageUrl;

  if (req.files && req.files.image) {
    const { image } = req.files;
    const uploadDir = path.resolve(__dirname, "../uploads");

    if (blog.imageUrl) {
      const oldImagePath = path.resolve(__dirname, `..${blog.imageUrl}`);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const imageName = uniqueSuffix + "-" + image.name;
    const uploadPath = path.join(uploadDir, imageName);

    await image.mv(uploadPath);
    imageUrl = `/uploads/${imageName}`;
  }

  blog = await Blog.findByIdAndUpdate(
    id,
    { title, description, content, tag, status, imageUrl },
    { new: true, runValidators: true, useFindAndModify: false }
  );

  res.status(200).json({
    success: true,
    message: "Blog updated successfully",
    blog,
  });
});

// 5. DELETE BLOG
export const deleteBlog = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const blog = await Blog.findById(id);
  if (!blog) {
    return next(new ErrorHandler("Blog not found!", 404));
  }
  if (blog.author.toString() !== req.user._id.toString()) {
    return next(
      new ErrorHandler("You are not authorized to delete this blog!", 403)
    );
  }
  if (blog.imageUrl) {
    const imagePath = path.resolve(__dirname, `..${blog.imageUrl}`);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
  }
  await blog.deleteOne();
  res.status(200).json({
    success: true,
    message: "Blog deleted!",
  });
});

// 6. GET ALL BLOGS (✅ FIXED: The Logic You Wanted)
export const getAllBlogs = catchAsyncError(async (req, res, next) => {
  // Default: Guests only see Public blogs
  let filter = { status: "public" }; 

  // If user is logged in:
  if (req.user) {
    filter = {
      $or: [
        { status: "public" }, // 1. Everyone sees Public blogs
        { status: "private", author: req.user._id } // 2. I see MY Private blogs (after approval)
      ]
    };
  }
  
  // Note: 'pending' status is NOT in the filter, so pending blogs are hidden from Main Feed.
  // They will still appear in 'getMyBlogs' endpoint.

  const blogs = await Blog.find(filter);
  res.status(200).json({
    success: true,
    blogs,
  });
});

// 7. GET SINGLE BLOG
export const getSingleBlog = catchAsyncError(async (req, res, next) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    return next(new ErrorHandler("Blog not found!", 404));
  }
  res.status(200).json({
    success: true,
    blog,
  });
});

// 8. GET MY BLOGS
export const getMyBlogs = catchAsyncError(async (req, res, next) => {
  // This dashboard shows EVERYTHING (Pending, Rejected, Private, Public) for the user
  const blogs = await Blog.find({ author: req.user._id });
  res.status(200).json({
    success: true,
    blogs,
  });
});

// 9. TOGGLE STATUS
export const toggleBlogStatus = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  const blog = await Blog.findById(id);
  if (!blog) {
    return next(new ErrorHandler("Blog not found!", 404));
  }
  if (blog.author.toString() !== req.user._id.toString()) {
    return next(
      new ErrorHandler("You are not authorized to modify this blog!", 403)
    );
  }
  blog.status = blog.status === "public" ? "private" : "public";
  await blog.save();
  res.status(200).json({
    success: true,
    message: `Blog status changed to ${blog.status}`,
    blog,
  });
});