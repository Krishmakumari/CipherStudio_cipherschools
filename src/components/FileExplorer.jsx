import React from "react";
import { createFile } from '../api';

export default function FileExplorer({ project, activeFile, setActiveFile, onDeleteFile, onSaveProject, colors }) {
  const files = Object.keys(project.files);

  async function handleCreateFile() {
    const name = prompt("New file path (e.g., /src/NewFile.js)");
    if (!name) return;
    
    try {
      if (project._id) {
        const fileData = {
          projectId: project._id,
          name: name,
          type: 'file',
          content: '// new file'
        };
        await createFile(fileData);
      }
      
      setActiveFile(name);
      alert('File created successfully!');
    } catch (error) {
      alert('Failed to create file: ' + error.message);
    }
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
      backgroundColor: colors.surface
    }}>
      {/* CipherStudios Logo */}
      <div style={{
        padding: "20px 16px",
        borderBottom: `1px solid ${colors.border}`,
        backgroundColor: colors.background,
        flexShrink: 0
      }}>
        <h2 style={{
          margin: 0,
          fontSize: "18px",
          fontWeight: "bold",
          color: colors.primary,
          letterSpacing: "0.5px"
        }}>CipherStudios</h2>
      </div>
      
      {/* Project Header */}
      <div style={{ 
        padding: "12px 16px", 
        borderBottom: `1px solid ${colors.border}`,
        backgroundColor: colors.surface,
        flexShrink: 0
      }}>
        <div style={{ 
          fontSize: "13px", 
          fontWeight: "600", 
          color: colors.text,
          marginBottom: "8px"
        }}>
          {project.name}
        </div>
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
          <button 
            onClick={handleCreateFile}
            style={{
              padding: "4px 8px",
              fontSize: "12px",
              border: `1px solid ${colors.border}`,
              borderRadius: "3px",
              backgroundColor: colors.background,
              cursor: "pointer",
              color: colors.textSecondary
            }}
          >
            + New File
          </button>
          <button 
            onClick={onSaveProject}
            style={{
              padding: "4px 8px",
              fontSize: "12px",
              border: `1px solid ${colors.border}`,
              borderRadius: "3px",
              backgroundColor: colors.primary,
              cursor: "pointer",
              color: "#fff"
            }}
          >
            Save
          </button>
        </div>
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
              backgroundColor: activeFile === file ? colors.primary : "transparent",
              color: activeFile === file ? "#fff" : colors.text,
              borderLeft: activeFile === file ? `3px solid ${colors.primary}` : "3px solid transparent",
              transition: "background-color 0.1s ease"
            }}
            onClick={() => setActiveFile(file)}
            onMouseEnter={(e) => {
              if (activeFile !== file) {
                e.currentTarget.style.backgroundColor = colors.surface;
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
                backgroundColor: activeFile === file ? "rgba(255,255,255,0.2)" : colors.border,
                color: activeFile === file ? "#fff" : colors.textSecondary,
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