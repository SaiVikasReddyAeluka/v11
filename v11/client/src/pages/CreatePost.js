"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import api from "../utils/api"
import RichTextEditor from "../components/RichTextEditor"

const CreatePost = () => {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [excerpt, setExcerpt] = useState("")
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedTags, setSelectedTags] = useState([])
  const [status, setStatus] = useState("draft")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    fetchCategories()
    fetchTags()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get("api/v1/categories")
      setCategories(response.data.categories)
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  const fetchTags = async () => {
    try {
      const response = await api.get("api/v1/tags")
      setTags(response.data.tags)
    } catch (error) {
      console.error("Error fetching tags:", error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim() || !content.trim()) {
      setError("Title and content are required")
      return
    }

    setLoading(true)
    setError("")

    try {
      const postData = {
        title: title.trim(),
        content,
        excerpt: excerpt.trim(),
        categories: selectedCategories,
        tags: selectedTags,
        status,
      }

      await api.post("api/v1/posts", postData)
      navigate("/dashboard")
    } catch (error) {
      setError(error.response?.data?.error || "Error creating post")
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryChange = (categoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId) ? prev.filter((id) => id !== categoryId) : [...prev, categoryId],
    )
  }

  const handleTagChange = (tagId) => {
    setSelectedTags((prev) => (prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]))
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1>Create New Post</h1>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-lg-8">
            <div className="card">
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">
                    Title *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter post title..."
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="excerpt" className="form-label">
                    Excerpt
                  </label>
                  <textarea
                    className="form-control"
                    id="excerpt"
                    rows="3"
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Brief description of your post..."
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Content *</label>
                  <RichTextEditor value={content} onChange={setContent} placeholder="Write your post content here..." />
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card mb-3">
              <div className="card-header">
                <h6 className="mb-0">Publish Settings</h6>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="status" className="form-label">
                    Status
                  </label>
                  <select
                    className="form-select"
                    id="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Creating..." : status === "published" ? "Publish" : "Save Draft"}
                  </button>
                  <button type="button" className="btn btn-outline-secondary" onClick={() => navigate("/dashboard")}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>

            <div className="card mb-3">
              <div className="card-header">
                <h6 className="mb-0">Categories</h6>
              </div>
              <div className="card-body">
                {categories.length > 0 ? (
                  categories.map((category) => (
                    <div key={category._id} className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`category-${category._id}`}
                        checked={selectedCategories.includes(category._id)}
                        onChange={() => handleCategoryChange(category._id)}
                      />
                      <label className="form-check-label" htmlFor={`category-${category._id}`}>
                        {category.name}
                      </label>
                    </div>
                  ))
                ) : (
                  <p className="text-muted">No categories available</p>
                )}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Tags</h6>
              </div>
              <div className="card-body">
                {tags.length > 0 ? (
                  tags.map((tag) => (
                    <div key={tag._id} className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`tag-${tag._id}`}
                        checked={selectedTags.includes(tag._id)}
                        onChange={() => handleTagChange(tag._id)}
                      />
                      <label className="form-check-label" htmlFor={`tag-${tag._id}`}>
                        {tag.name}
                      </label>
                    </div>
                  ))
                ) : (
                  <p className="text-muted">No tags available</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreatePost
