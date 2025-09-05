const express = require("express")
const Tag = require("../models/Tag")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all tags
router.get("/", async (req, res) => {
  try {
    const tags = await Tag.find().populate("author", "name")
    res.json({ tags })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Create tag
router.post("/", auth, async (req, res) => {
  try {
    const { name } = req.body

    const existingTag = await Tag.findOne({ name })
    if (existingTag) {
      return res.status(400).json({ error: "Tag already exists" })
    }

    const tag = new Tag({
      name,
      author: req.user._id,
    })

    await tag.save()

    res.status(201).json({ message: "Tag created successfully", tag })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

module.exports = router
