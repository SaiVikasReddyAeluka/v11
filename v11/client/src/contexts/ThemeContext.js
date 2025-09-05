"use client"

import { createContext, useState, useContext, useEffect } from "react"

const ThemeContext = createContext()

export const useTheme = () => {
  return useContext(ThemeContext)
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("default")
  const [customTheme, setCustomTheme] = useState({
    primaryColor: "#007bff",
    secondaryColor: "#6c757d",
    fontFamily: "Arial, sans-serif",
  })

  useEffect(() => {
    const savedTheme = localStorage.getItem("blogify-theme")
    const savedCustomTheme = localStorage.getItem("blogify-custom-theme")

    if (savedTheme) {
      setTheme(savedTheme)
    }

    if (savedCustomTheme) {
      setCustomTheme(JSON.parse(savedCustomTheme))
    }
  }, [])

  const updateTheme = (newTheme) => {
    setTheme(newTheme)
    localStorage.setItem("blogify-theme", newTheme)
  }

  const updateCustomTheme = (newCustomTheme) => {
    setCustomTheme(newCustomTheme)
    localStorage.setItem("blogify-custom-theme", JSON.stringify(newCustomTheme))
  }

  const value = {
    theme,
    customTheme,
    updateTheme,
    updateCustomTheme,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
