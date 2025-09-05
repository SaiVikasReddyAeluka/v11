"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"

const Tags = () => {
  const [tags, setTags] = useState([])
  const [newTagName, setNewTagName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchTags()
  }, [])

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

    if (!newTagName.trim()) {
      setError("Tag name is required")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await api.post("api/v1/tags", {
        name: newTagName.trim(),
      })
      setTags([...tags, response.data.tag])
      setNewTagName("")
    } catch (error) {
      setError(error.response?.data?.error || "Error creating tag")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1>Manage Tags</h1>
          <p className="lead">Create tags to help categorize your blog posts.</p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Create New Tag</h5>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="tagName" className="form-label">
                    Tag Name *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="tagName"
                    value={newTagName}
                    onChange={(e) => setNewTagName(e.target.value)}
                    placeholder="Enter tag name..."
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Creating..." : "Create Tag"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Existing Tags</h5>
            </div>
            <div className="card-body">
              {tags.length > 0 ? (
                <div>
                  {tags.map((tag) => (
                    <span key={tag._id} className="badge bg-secondary me-2 mb-2">
                      #{tag.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No tags created yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Tags
