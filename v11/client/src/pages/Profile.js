"use client"

import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"

const Profile = () => {
  const { currentUser } = useAuth()
  const [profile, setProfile] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    bio: "",
    avatar: "",
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      // Would update profile via API
      setTimeout(() => {
        setMessage("Profile updated successfully!")
        setLoading(false)
      }, 1000)
    } catch (error) {
      setMessage("Error updating profile")
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-8 mx-auto">
          <div className="card">
            <div className="card-header">
              <h3 className="mb-0">Profile Settings</h3>
            </div>
            <div className="card-body">
              {message && (
                <div className={`alert ${message.includes("Error") ? "alert-danger" : "alert-success"}`}>{message}</div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-4 text-center mb-4">
                    <img
                      src={profile.avatar || "/placeholder.svg?height=150&width=150"}
                      alt="Profile"
                      className="rounded-circle mb-3"
                      width="150"
                      height="150"
                    />
                    <div>
                      <button type="button" className="btn btn-outline-primary btn-sm">
                        Change Avatar
                      </button>
                    </div>
                  </div>

                  <div className="col-md-8">
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">
                        Full Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={profile.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">
                        Email
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={profile.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="bio" className="form-label">
                        Bio
                      </label>
                      <textarea
                        className="form-control"
                        id="bio"
                        name="bio"
                        rows="4"
                        value={profile.bio}
                        onChange={handleInputChange}
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-end">
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? "Updating..." : "Update Profile"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
