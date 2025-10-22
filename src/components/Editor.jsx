import React from "react";

export default function Editor({ path, content, onChange, colors }) {
  if (!path) {
    return (
      <div style={{ 
        width: "100%",
        height: "100%",
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        color: colors.textSecondary,
        fontSize: "16px",
        backgroundColor: colors.surface
      }}>
        Select a file to start editing
      </div>
    );
  }

  return (
    <textarea
      value={content || ""}
      onChange={e => onChange(e.target.value)}
      style={{ 
        width: "100%",
        height: "100%",
        border: "none",
        outline: "none",
        fontFamily: "'Fira Code', 'Consolas', 'Monaco', monospace",
        fontSize: "14px",
        lineHeight: "1.6",
        padding: "16px",
        backgroundColor: colors.background,
        color: colors.text,
        resize: "none",
        tabSize: 2,
        boxSizing: "border-box"
      }}
      placeholder="Start typing your code..."
      spellCheck={false}
    />
  );
}