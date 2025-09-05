const express = require("express")
const Category = require("../models/Category")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find().populate("author", "name")
    res.json({ categories })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Create category
router.post("/", auth, async (req, res) => {
  try {
    const { name, description, color } = req.body

    const existingCategory = await Category.findOne({ name })
    if (existingCategory) {
      return res.status(400).json({ error: "Category already exists" })
    }

    const category = new Category({
      name,
      description,
      color,
      author: req.user._id,
    })

    await category.save()

    res.status(201).json({ message: "Category created successfully", category })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

module.exports = router
