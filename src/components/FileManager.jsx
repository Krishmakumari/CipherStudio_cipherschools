import React, { useState } from 'react';
import { useTheme } from './ThemeProvider';

export default function FileManager({ project, activeFile, setActiveFile, onDeleteFile, onSaveProject, onCreateFile, onRenameFile }) {
  const { colors } = useTheme();
  const [renamingFile, setRenamingFile] = useState(null);
  const [newName, setNewName] = useState('');

  const files = Object.keys(project.files);

  const handleCreateFile = () => {
    const name = prompt("New file path (e.g., /src/NewFile.js):");
    if (name) {
      onCreateFile(name, '// new file');
    }
  };

  const handleCreateFolder = () => {
    const name = prompt("New folder path (e.g., /src/components):");
    if (name) {
      onCreateFile(name, null, 'folder');
    }
  };

  const startRename = (file) => {
    setRenamingFile(file);
    setNewName(file);
  };

  const handleRename = () => {
    if (newName && newName !== renamingFile) {
      onRenameFile(renamingFile, newName);
    }
    setRenamingFile(null);
    setNewName('');
  };

  const getFileIcon = (path) => {
    if (path.endsWith('.js') || path.endsWith('.jsx')) return '📄';
    if (path.endsWith('.json')) return '⚙️';
    if (path.endsWith('.html')) return '🌐';
    if (path.endsWith('.css')) return '🎨';
    return '📁';
  };

  return (
    <div style={{ 
      height: "100vh", 
      display: "flex", 
      flexDirection: "column",
      backgroundColor: colors.surface
    }}>
      {/* Header */}
      <div style={{ 
        padding: "12px 16px", 
        borderBottom: `1px solid ${colors.border}`,
        backgroundColor: colors.background,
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
            + File
          </button>
          <button 
            onClick={handleCreateFolder}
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
            + Folder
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
              borderLeft: activeFile === file ? `3px solid ${colors.primary}` : "3px solid transparent"
            }}
            onClick={() => setActiveFile(file)}
          >
            <span style={{ marginRight: "8px", fontSize: "12px" }}>
              {getFileIcon(file)}
            </span>
            
            {renamingFile === file ? (
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onBlur={handleRename}
                onKeyPress={(e) => e.key === 'Enter' && handleRename()}
                style={{
                  flex: 1,
                  background: colors.background,
                  border: `1px solid ${colors.border}`,
                  color: colors.text,
                  padding: '2px 4px',
                  fontSize: '12px'
                }}
                autoFocus
              />
            ) : (
              <span 
                style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                onDoubleClick={() => startRename(file)}
              >
                {file.replace(/^\//, '')}
              </span>
            )}
            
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