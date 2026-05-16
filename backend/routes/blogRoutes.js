const express = require("express");
const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const Blog = require("../models/Blog");

const router = express.Router();

// memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage });

// GET
router.get("/", async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

// CREATE
router.post("/", upload.single("image"), async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    cloudinary.uploader.upload_stream(
      { folder: "blogs" },
      async (error, result) => {

        if (error) {
          console.log(error);
          return res.status(500).json(error);
        }

        const newBlog = new Blog({
          title: req.body.title,
          description: req.body.description,
          image: result.secure_url
        });

        await newBlog.save();

        res.json(newBlog);
      }
    ).end(req.file.buffer);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
});
// DELETE
router.delete("/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;