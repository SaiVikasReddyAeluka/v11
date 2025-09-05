const express = require("express")
const { body, validationResult } = require("express-validator")
const Post = require("../models/Post")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all posts
router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 10, search, category, tag, author } = req.query
    const query = {}

    if (author) {
      query.author = author
    } else {
      query.status = "published"
    }

    if (search) {
      query.$or = [{ title: { $regex: search, $options: "i" } }, { content: { $regex: search, $options: "i" } }]
    }

    if (category) {
      query.categories = category
    }

    if (tag) {
      query.tags = tag
    }

    const posts = await Post.find(query)
      .populate("author", "name email")
      .populate("categories", "name color")
      .populate("tags", "name")
      .sort({ publishDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Post.countDocuments(query)

    res.json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    })
  } catch (error) {
    console.error("Error fetching posts:", error)
    res.status(500).json({ error: "Server error" })
  }
})

// Get single post
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "name email avatar")
      .populate("categories", "name color")
      .populate("tags", "name")

    if (!post) {
      return res.status(404).json({ error: "Post not found" })
    }

    post.views += 1
    await post.save()

    res.json(post)
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Create post
router.post("/", auth, [body("title").notEmpty().trim(), body("content").notEmpty()], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: "Invalid request body" })
    }

    const { title, content, categories, tags, media, status, publishDate } = req.body

    const post = new Post({
      title,
      content,
      author: req.user._id,
      categories: categories || [],
      tags: tags || [],
      media: media || [],
      status: status || "draft",
      publishDate: publishDate || Date.now(),
    })

    await post.save()
    await post.populate("author", "name email")

    res.status(201).json({ message: "Post created successfully", post })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Update post
router.put("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ error: "Post not found" })
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Not authorized" })
    }

    const { title, content, categories, tags, media, status } = req.body

    post.title = title || post.title
    post.content = content || post.content
    post.categories = categories || post.categories
    post.tags = tags || post.tags
    post.media = media || post.media
    post.status = status || post.status

    await post.save()

    res.json({ message: "Post updated successfully", post })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Delete post
router.delete("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)

    if (!post) {
      return res.status(404).json({ error: "Post not found" })
    }

    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Not authorized" })
    }

    await Post.findByIdAndDelete(req.params.id)

    res.json({ message: "Post deleted successfully" })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

module.exports = router
