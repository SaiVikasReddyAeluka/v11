"use client"

import { useState, useRef, useEffect } from "react"

const RichTextEditor = ({ value, onChange, placeholder }) => {
  const editorRef = useRef(null)
  const [isEditorFocused, setIsEditorFocused] = useState(false)

  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value || ""
    }
  }, [value])

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const formatText = (command, value = null) => {
    document.execCommand(command, false, value)
    editorRef.current.focus()
    handleInput()
  }

  const insertLink = () => {
    const url = prompt("Enter URL:")
    if (url) {
      formatText("createLink", url)
    }
  }

  const insertImage = () => {
    const url = prompt("Enter image URL:")
    if (url) {
      formatText("insertImage", url)
    }
  }

  const handleKeyDown = (e) => {
    // Handle tab key for indentation
    if (e.key === "Tab") {
      e.preventDefault()
      if (e.shiftKey) {
        formatText("outdent")
      } else {
        formatText("indent")
      }
    }
  }

  return (
    <div className="rich-text-editor border rounded">
      {/* Toolbar */}
      <div className="toolbar border-bottom p-2 bg-light">
        <div className="btn-toolbar" role="toolbar">
          <div className="btn-group me-2" role="group">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("bold")}
              title="Bold"
            >
              <strong>B</strong>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("italic")}
              title="Italic"
            >
              <em>I</em>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("underline")}
              title="Underline"
            >
              <u>U</u>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("strikeThrough")}
              title="Strikethrough"
            >
              <s>S</s>
            </button>
          </div>

          <div className="btn-group me-2" role="group">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("formatBlock", "h1")}
              title="Heading 1"
            >
              H1
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("formatBlock", "h2")}
              title="Heading 2"
            >
              H2
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("formatBlock", "h3")}
              title="Heading 3"
            >
              H3
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("formatBlock", "p")}
              title="Paragraph"
            >
              P
            </button>
          </div>

          <div className="btn-group me-2" role="group">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("insertUnorderedList")}
              title="Bullet List"
            >
              • List
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("insertOrderedList")}
              title="Numbered List"
            >
              1. List
            </button>
          </div>

          <div className="btn-group me-2" role="group">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("justifyLeft")}
              title="Align Left"
            >
              ←
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("justifyCenter")}
              title="Align Center"
            >
              ↔
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("justifyRight")}
              title="Align Right"
            >
              →
            </button>
          </div>

          <div className="btn-group me-2" role="group">
            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={insertLink} title="Insert Link">
              🔗
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={insertImage}
              title="Insert Image"
            >
              🖼️
            </button>
          </div>

          <div className="btn-group" role="group">
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => formatText("removeFormat")}
              title="Clear Formatting"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        className={`editor-content p-3 ${isEditorFocused ? "focused" : ""}`}
        style={{
          minHeight: "300px",
          outline: "none",
          lineHeight: "1.6",
        }}
        onInput={handleInput}
        onFocus={() => setIsEditorFocused(true)}
        onBlur={() => setIsEditorFocused(false)}
        onKeyDown={handleKeyDown}
        data-placeholder={placeholder}
        suppressContentEditableWarning={true}
      />

      <style jsx>{`
        .editor-content:empty:before {
          content: attr(data-placeholder);
          color: #6c757d;
          font-style: italic;
        }
        .editor-content.focused {
          box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
        }
        .editor-content img {
          max-width: 100%;
          height: auto;
        }
        .editor-content a {
          color: #0d6efd;
          text-decoration: underline;
        }
      `}</style>
    </div>
  )
}

export default RichTextEditor
