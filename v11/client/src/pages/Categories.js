"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [newCategory, setNewCategory] = useState({
    name: "",
    description: "",
    color: "#007bff",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get("api/v1/categories")
      setCategories(response.data.categories)
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!newCategory.name.trim()) {
      setError("Category name is required")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await api.post("api/v1/categories", newCategory)
      setCategories([...categories, response.data.category])
      setNewCategory({ name: "", description: "", color: "#007bff" })
    } catch (error) {
      setError(error.response?.data?.error || "Error creating category")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1>Manage Categories</h1>
          <p className="lead">Organize your blog posts with categories.</p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Create New Category</h5>
            </div>
            <div className="card-body">
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Name *
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    value={newCategory.name}
                    onChange={(e) =>
                      setNewCategory({
                        ...newCategory,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter category name..."
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    Description
                  </label>
                  <textarea
                    className="form-control"
                    id="description"
                    rows="3"
                    value={newCategory.description}
                    onChange={(e) =>
                      setNewCategory({
                        ...newCategory,
                        description: e.target.value,
                      })
                    }
                    placeholder="Enter category description..."
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="color" className="form-label">
                    Color
                  </label>
                  <input
                    type="color"
                    className="form-control form-control-color"
                    id="color"
                    value={newCategory.color}
                    onChange={(e) =>
                      setNewCategory({
                        ...newCategory,
                        color: e.target.value,
                      })
                    }
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Creating..." : "Create Category"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Existing Categories</h5>
            </div>
            <div className="card-body">
              {categories.length > 0 ? (
                <div className="list-group">
                  {categories.map((category) => (
                    <div key={category._id} className="list-group-item">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <span className="badge me-2" style={{ backgroundColor: category.color }}>
                            {category.name}
                          </span>
                          {category.description && <small className="text-muted d-block">{category.description}</small>}
                        </div>
                        <small className="text-muted">By {category.author?.name || "Unknown"}</small>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No categories created yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Categories
