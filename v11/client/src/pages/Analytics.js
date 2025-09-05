"use client"

import { useState, useEffect } from "react"
import api from "../utils/api"
import { useAuth } from "../contexts/AuthContext"

const Analytics = () => {
  const [analytics, setAnalytics] = useState({
    totalPosts: 0,
    totalViews: 0,
    totalComments: 0,
    popularPosts: [],
    recentActivity: [],
  })
  const [loading, setLoading] = useState(true)
  const { currentUser } = useAuth()

  useEffect(() => {
    if (currentUser?._id) {
      fetchAnalytics()
    }
  }, [currentUser?._id])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)

      const postsResponse = await api.get("/api/v1/posts", {
        params: { author: currentUser._id },
      })

      const userPosts = postsResponse.data.posts

      const totalViews = userPosts.reduce((sum, post) => sum + post.views, 0)
      const popularPosts = userPosts.sort((a, b) => b.views - a.views).slice(0, 5)

      setAnalytics({
        totalPosts: userPosts.length,
        totalViews,
        totalComments: 0, // Would need to implement comment counting
        popularPosts,
        recentActivity: userPosts.slice(0, 5),
      })
    } catch (error) {
      console.error("Error fetching analytics:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1>Analytics Dashboard</h1>
          <p className="lead">Track your blog's performance and engagement.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card analytics-card text-center">
            <div className="card-body">
              <h5 className="card-title">Total Posts</h5>
              <h2>{analytics.totalPosts}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card analytics-card text-center">
            <div className="card-body">
              <h5 className="card-title">Total Views</h5>
              <h2>{analytics.totalViews}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card analytics-card text-center">
            <div className="card-body">
              <h5 className="card-title">Comments</h5>
              <h2>{analytics.totalComments}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card analytics-card text-center">
            <div className="card-body">
              <h5 className="card-title">Avg. Views</h5>
              <h2>{analytics.totalPosts > 0 ? Math.round(analytics.totalViews / analytics.totalPosts) : 0}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Most Popular Posts</h5>
            </div>
            <div className="card-body">
              {analytics.popularPosts.length > 0 ? (
                <div className="list-group list-group-flush">
                  {analytics.popularPosts.map((post, index) => (
                    <div key={post._id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">{post.title}</h6>
                        <small className="text-muted">Published {formatDate(post.publishDate)}</small>
                      </div>
                      <span className="badge bg-primary rounded-pill">{post.views} views</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No posts available.</p>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Recent Activity</h5>
            </div>
            <div className="card-body">
              {analytics.recentActivity.length > 0 ? (
                <div className="list-group list-group-flush">
                  {analytics.recentActivity.map((post) => (
                    <div key={post._id} className="list-group-item">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1">{post.title}</h6>
                          <small className="text-muted">{formatDate(post.createdAt)}</small>
                        </div>
                        <span
                          className={`badge ${
                            post.status === "published"
                              ? "bg-success"
                              : post.status === "draft"
                                ? "bg-warning"
                                : "bg-info"
                          }`}
                        >
                          {post.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No recent activity.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Chart Placeholder */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Performance Overview</h5>
            </div>
            <div className="card-body">
              <div className="text-center py-5">
                <p className="text-muted">
                  Performance charts would be displayed here with a charting library like Chart.js
                </p>
                <small className="text-muted">
                  This would show views over time, engagement metrics, and growth trends
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics
