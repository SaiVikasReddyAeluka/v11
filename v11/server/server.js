const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const dotenv = require("dotenv")

// Load environment variables
dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/v1/auth", require("./routes/auth"))
app.use("/api/v1/posts", require("./routes/posts"))
app.use("/api/v1/categories", require("./routes/categories"))
app.use("/api/v1/tags", require("./routes/tags"))
app.use("/api/v1/comments", require("./routes/comments"))

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err))

// Basic route
app.get("/", (req, res) => {
  res.json({ message: "Blogify API is running!" })
})

// Handle 404s (Express v5 safe)
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.originalUrl} not found`,
    availableRoutes: [
      "GET /api/v1/auth/me",
      "POST /api/v1/auth/login",
      "POST /api/v1/auth/signup",
      "GET /api/v1/posts",
      "POST /api/v1/posts",
    ],
  })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error("🔥 Server error:", err.stack)
  res.status(500).json({ message: "Something went wrong!", error: err.message })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})
