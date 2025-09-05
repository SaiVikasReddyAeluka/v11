"use client"

import { useState } from "react"
import { useTheme } from "../contexts/ThemeContext"

const Settings = () => {
  const { theme, customTheme, updateTheme, updateCustomTheme } = useTheme()
  const [socialMedia, setSocialMedia] = useState({
    twitter: "",
    facebook: "",
    instagram: "",
    linkedin: "",
  })

  const themes = [
    { id: "default", name: "Default", primary: "#007bff", secondary: "#6c757d" },
    { id: "dark", name: "Dark", primary: "#343a40", secondary: "#495057" },
    { id: "green", name: "Nature", primary: "#28a745", secondary: "#20c997" },
    { id: "purple", name: "Purple", primary: "#6f42c1", secondary: "#e83e8c" },
  ]

  const handleThemeSelect = (themeId) => {
    updateTheme(themeId)
  }

  const handleCustomThemeChange = (property, value) => {
    updateCustomTheme({
      ...customTheme,
      [property]: value,
    })
  }

  const handleSocialMediaChange = (platform, value) => {
    setSocialMedia({
      ...socialMedia,
      [platform]: value,
    })
  }

  const handleSocialMediaSave = () => {
    // Would save to backend
    alert("Social media settings saved!")
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h1>Settings</h1>
          <p className="lead">Customize your blog appearance and social media integration.</p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <div className="card mb-4">
            <div className="card-header">
              <h5 className="mb-0">Theme Selection</h5>
            </div>
            <div className="card-body">
              <div className="row">
                {themes.map((themeOption) => (
                  <div key={themeOption.id} className="col-6 mb-3">
                    <div
                      className={`theme-selector p-3 rounded text-center ${theme === themeOption.id ? "active" : ""}`}
                      onClick={() => handleThemeSelect(themeOption.id)}
                      style={{
                        background: `linear-gradient(135deg, ${themeOption.primary} 0%, ${themeOption.secondary} 100%)`,
                        color: "white",
                      }}
                    >
                      <strong>{themeOption.name}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card mb-4">
            <div className="card-header">
              <h5 className="mb-0">Custom Theme</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="primaryColor" className="form-label">
                  Primary Color
                </label>
                <input
                  type="color"
                  className="form-control form-control-color"
                  id="primaryColor"
                  value={customTheme.primaryColor}
                  onChange={(e) => handleCustomThemeChange("primaryColor", e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="secondaryColor" className="form-label">
                  Secondary Color
                </label>
                <input
                  type="color"
                  className="form-control form-control-color"
                  id="secondaryColor"
                  value={customTheme.secondaryColor}
                  onChange={(e) => handleCustomThemeChange("secondaryColor", e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="fontFamily" className="form-label">
                  Font Family
                </label>
                <select
                  className="form-select"
                  id="fontFamily"
                  value={customTheme.fontFamily}
                  onChange={(e) => handleCustomThemeChange("fontFamily", e.target.value)}
                >
                  <option value="Arial, sans-serif">Arial</option>
                  <option value="Georgia, serif">Georgia</option>
                  <option value="'Times New Roman', serif">Times New Roman</option>
                  <option value="'Courier New', monospace">Courier New</option>
                </select>
              </div>

              <button className="btn btn-primary" onClick={() => updateTheme("custom")}>
                Apply Custom Theme
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Social Media Integration</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label htmlFor="twitter" className="form-label">
                  Twitter Username
                </label>
                <div className="input-group">
                  <span className="input-group-text">@</span>
                  <input
                    type="text"
                    className="form-control"
                    id="twitter"
                    value={socialMedia.twitter}
                    onChange={(e) => handleSocialMediaChange("twitter", e.target.value)}
                    placeholder="username"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="facebook" className="form-label">
                  Facebook Page URL
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="facebook"
                  value={socialMedia.facebook}
                  onChange={(e) => handleSocialMediaChange("facebook", e.target.value)}
                  placeholder="https://facebook.com/yourpage"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="instagram" className="form-label">
                  Instagram Username
                </label>
                <div className="input-group">
                  <span className="input-group-text">@</span>
                  <input
                    type="text"
                    className="form-control"
                    id="instagram"
                    value={socialMedia.instagram}
                    onChange={(e) => handleSocialMediaChange("instagram", e.target.value)}
                    placeholder="username"
                  />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="linkedin" className="form-label">
                  LinkedIn Profile URL
                </label>
                <input
                  type="url"
                  className="form-control"
                  id="linkedin"
                  value={socialMedia.linkedin}
                  onChange={(e) => handleSocialMediaChange("linkedin", e.target.value)}
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>

              <button className="btn btn-primary" onClick={handleSocialMediaSave}>
                Save Social Media Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
