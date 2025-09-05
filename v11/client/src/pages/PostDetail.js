"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import axios from "axios"
import { useAuth } from "../contexts/AuthContext"

const PostDetail = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState("")
  const [loading, setLoading] = useState(true)
  const [commentLoading, setCommentLoading] = useState(false)
  const { currentUser } = useAuth()

  useEffect(() => {
    fetchPost()
    fetchComments()
  }, [id])

  const fetchPost = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/v1/posts/${id}`)
      setPost(response.data)
    } catch (error) {
      console.error("Error fetching post:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchComments = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/v1/comments/post/${id}`)
      setComments(response.data.comments)
    } catch (error) {
      console.error("Error fetching comments:", error)
    }
  }

  const handleCommentSubmit = async (e) => {
    e.preventDefault()

    if (!newComment.trim()) return
    if (!currentUser) {
      alert("Please login to comment")
      return
    }

    setCommentLoading(true)

    try {
      const response = await axios.post("http://localhost:5000/api/v1/comments", {
        content: newComment.trim(),
        post: id,
      })

      setComments([response.data.comment, ...comments])
      setNewComment("")
    } catch (error) {
      console.error("Error creating comment:", error)
    } finally {
      setCommentLoading(false)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const sharePost = (platform) => {
    const url = window.location.href
    const title = post?.title || "Check out this post"

    let shareUrl = ""

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
        break
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`
        break
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
        break
      default:
        return
    }

    window.open(shareUrl, "_blank", "width=600,height=400")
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

  if (!post) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          Post not found.
        </div>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <article className="card">
            <div className="card-body">
              <header className="mb-4">
                <h1 className="card-title">{post.title}</h1>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center">
                    <img
                      src={post.author?.avatar || "/placeholder.svg?height=40&width=40"}
                      alt={post.author?.name}
                      className="rounded-circle me-2"
                      width="40"
                      height="40"
                    />
                    <div>
                      <small className="text-muted">By {post.author?.name || "Anonymous"}</small>
                      <br />
                      <small className="text-muted">
                        {formatDate(post.publishDate)} • {post.views} views
                      </small>
                    </div>
                  </div>

                  {currentUser && currentUser.id === post.author?._id && (
                    <Link to={`/edit-post/${post._id}`} className="btn btn-outline-primary btn-sm">
                      Edit Post
                    </Link>
                  )}
                </div>

                <div className="mb-3">
                  {post.categories?.map((category) => (
                    <span key={category._id} className="badge me-1" style={{ backgroundColor: category.color }}>
                      {category.name}
                    </span>
                  ))}
                  {post.tags?.map((tag) => (
                    <span key={tag._id} className="badge bg-secondary me-1">
                      #{tag.name}
                    </span>
                  ))}
                </div>
              </header>

              <div className="post-content mb-4" dangerouslySetInnerHTML={{ __html: post.content }} />

              <footer>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <strong>Share this post:</strong>
                    <div className="d-inline-flex ms-2">
                      <button
                        className="social-share-btn facebook"
                        onClick={() => sharePost("facebook")}
                        title="Share on Facebook"
                      >
                        f
                      </button>
                      <button
                        className="social-share-btn twitter"
                        onClick={() => sharePost("twitter")}
                        title="Share on Twitter"
                      >
                        t
                      </button>
                      <button
                        className="social-share-btn linkedin"
                        onClick={() => sharePost("linkedin")}
                        title="Share on LinkedIn"
                      >
                        in
                      </button>
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </article>

          {/* Comments Section */}
          <div className="card mt-4">
            <div className="card-header">
              <h5 className="mb-0">Comments ({comments.length})</h5>
            </div>
            <div className="card-body">
              {currentUser ? (
                <form onSubmit={handleCommentSubmit} className="mb-4">
                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Write a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={commentLoading}>
                    {commentLoading ? "Posting..." : "Post Comment"}
                  </button>
                </form>
              ) : (
                <div className="alert alert-info">
                  <Link to="/login">Login</Link> to post a comment.
                </div>
              )}

              {comments.length > 0 ? (
                <div className="comments-list">
                  {comments.map((comment) => (
                    <div key={comment._id} className="border-bottom pb-3 mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <img
                          src={comment.author?.avatar || "/placeholder.svg?height=32&width=32"}
                          alt={comment.author?.name}
                          className="rounded-circle me-2"
                          width="32"
                          height="32"
                        />
                        <div>
                          <strong>{comment.author?.name || "Anonymous"}</strong>
                          <br />
                          <small className="text-muted">{formatDate(comment.createdAt)}</small>
                        </div>
                      </div>
                      <p className="mb-0">{comment.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No comments yet. Be the first to comment!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostDetail
