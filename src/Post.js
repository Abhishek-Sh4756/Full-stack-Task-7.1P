import React, { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { markdown } from "@codemirror/lang-markdown";
import { oneDark } from "@codemirror/theme-one-dark";
import ReactMarkdown from "react-markdown";
import "./Post.css";

function PostQuestion() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  return (
    <div className="post-container">
      <h2 className="post-heading">Create a New Question</h2>

      <input
        type="text"
        placeholder="Enter your question title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="title-input"
      />

      <div className="editor-preview-container">
        <div className="editor-section">
          <h3>Write your code in this section</h3>
          <CodeMirror
            value={content}
            height="300px"
            theme={oneDark}
            extensions={[markdown()]}
            onChange={(value) => setContent(value)}
          />
        </div>

        <div className="preview-section">
          <h3>Preview</h3>
          <div className="preview-box">
            {content ? (
              <ReactMarkdown>{content}</ReactMarkdown>
            ) : (
              <p className="placeholder">Start typing to see preview...</p>
            )}
          </div>
        </div>
      </div>

      <button className="submit-btn">Post Question</button>
    </div>
  );
}

export default PostQuestion;
