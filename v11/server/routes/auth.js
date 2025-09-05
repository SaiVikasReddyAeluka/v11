const express = require("express")
const jwt = require("jsonwebtoken")
const { body, validationResult } = require("express-validator")
const User = require("../models/User")
const auth = require("../middleware/auth")

const router = express.Router()

// Sign Up
router.post(
  "/signup",
  [body("email").isEmail().normalizeEmail(), body("password").isLength({ min: 6 })],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: "Invalid request body" })
      }

      const { email, password } = req.body

      // Check if user exists
      const existingUser = await User.findOne({ email })
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" })
      }

      // Create user
      const user = new User({ email, password })
      await user.save()

      res.status(201).json({ message: "User created successfully" })
    } catch (error) {
      res.status(500).json({ error: "Server error" })
    }
  },
)

// Log In
router.post("/login", [body("email").isEmail().normalizeEmail(), body("password").exists()], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: "Invalid credentials" })
    }

    const { email, password } = req.body

    // Check user exists
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    // Check password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" })
    }

    // Generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })

    res.json({ token, user: { id: user._id, email: user.email, name: user.name } })
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Get current user
router.get("/me", auth, async (req, res) => {
  res.json(req.user)
})

module.exports = router
