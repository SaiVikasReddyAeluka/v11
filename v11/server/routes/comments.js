const express = require("express")
const Comment = require("../models/Comment")
const auth = require("../middleware/auth")

const router = express.Router()

// Get comments for a post
router.get("/post/:postId", async (req, res) => {
  try {
    const comments = await Comment.find({
      post: req.params.postId,
      status: "approved",
    })
      .populate("author", "name avatar")
      .sort({ createdAt: -1 })

    res.json({ comments })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Create comment
router.post("/", auth, async (req, res) => {
  try {
    const { content, post, parentComment } = req.body

    const comment = new Comment({
      content,
      author: req.user._id,
      post,
      parentComment,
    })

    await comment.save()
    await comment.populate("author", "name avatar")

    res.status(201).json({ message: "Comment created successfully", comment })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

module.exports = router
