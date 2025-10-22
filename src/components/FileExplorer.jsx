import React from "react";

export default function FileExplorer({ project, activeFile, setActiveFile, onDeleteFile }) {
  const files = Object.keys(project.files);

  function createFile() {
    const name = prompt("New file path (e.g., /src/NewFile.js)");
    if (!name) return;
    setActiveFile(name);
  }

  function getFileIcon(path) {
    if (path.endsWith('.js') || path.endsWith('.jsx')) return '📄';
    if (path.endsWith('.json')) return '⚙️';
    if (path.endsWith('.html')) return '🌐';
    if (path.endsWith('.css')) return '🎨';
    return '📄';
  }

  return (
    <div style={{ 
      height: "100vh", 
      display: "flex", 
      flexDirection: "column",
      backgroundColor: "#f6f8fa"
    }}>
      {/* Header */}
      <div style={{ 
        padding: "12px 16px", 
        borderBottom: "1px solid #e1e4e8",
        backgroundColor: "#fff",
        flexShrink: 0
      }}>
        <div style={{ 
          fontSize: "13px", 
          fontWeight: "600", 
          color: "#24292e",
          marginBottom: "8px"
        }}>
          {project.name}
        </div>
        <button 
          onClick={createFile}
          style={{
            padding: "4px 8px",
            fontSize: "12px",
            border: "1px solid #d1d5da",
            borderRadius: "3px",
            backgroundColor: "#fafbfc",
            cursor: "pointer",
            color: "#586069"
          }}
        >
          + New File
        </button>
      </div>

      {/* File List */}
      <div style={{ 
        flex: 1, 
        overflowY: "auto",
        overflowX: "hidden"
      }}>
        {files.map(file => (
          <div
            key={file}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 16px",
              cursor: "pointer",
              fontSize: "13px",
              backgroundColor: activeFile === file ? "#0366d6" : "transparent",
              color: activeFile === file ? "#fff" : "#24292e",
              borderLeft: activeFile === file ? "3px solid #0366d6" : "3px solid transparent",
              transition: "background-color 0.1s ease"
            }}
            onClick={() => setActiveFile(file)}
            onMouseEnter={(e) => {
              if (activeFile !== file) {
                e.currentTarget.style.backgroundColor = "#f1f8ff";
              }
            }}
            onMouseLeave={(e) => {
              if (activeFile !== file) {
                e.currentTarget.style.backgroundColor = "transparent";
              }
            }}
          >
            <span style={{ marginRight: "8px", fontSize: "12px" }}>
              {getFileIcon(file)}
            </span>
            <span style={{ 
              flex: 1, 
              overflow: "hidden", 
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            }}>
              {file.replace(/^\//, '')}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (confirm(`Delete ${file}?`)) {
                  onDeleteFile(file);
                }
              }}
              style={{
                marginLeft: "8px",
                padding: "2px 6px",
                fontSize: "11px",
                border: "none",
                borderRadius: "2px",
                backgroundColor: activeFile === file ? "rgba(255,255,255,0.2)" : "#e1e4e8",
                color: activeFile === file ? "#fff" : "#586069",
                cursor: "pointer",
                opacity: 0.7
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}