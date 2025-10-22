import React, { useState } from 'react';

export default function TreeView({ files, onFileSelect, onFileDelete, activeFile }) {
  const [expandedFolders, setExpandedFolders] = useState(new Set());

  // Build tree structure from flat file list
  const buildTree = (files) => {
    const tree = [];
    const fileMap = {};
    
    // Create file map
    files.forEach(file => {
      fileMap[file._id] = { ...file, children: [] };
    });
    
    // Build tree
    files.forEach(file => {
      if (file.parentId && fileMap[file.parentId]) {
        fileMap[file.parentId].children.push(fileMap[file._id]);
      } else {
        tree.push(fileMap[file._id]);
      }
    });
    
    return tree;
  };

  const toggleFolder = (folderId) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const renderTree = (nodes, level = 0) => {
    return nodes.map(node => (
      <div key={node._id} style={{ marginLeft: level * 16 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '4px 8px',
            cursor: 'pointer',
            backgroundColor: activeFile === node._id ? '#0366d6' : 'transparent',
            color: activeFile === node._id ? '#fff' : '#24292e',
            fontSize: '13px'
          }}
          onClick={() => {
            if (node.type === 'folder') {
              toggleFolder(node._id);
            } else {
              onFileSelect(node);
            }
          }}
        >
          {node.type === 'folder' && (
            <span style={{ marginRight: '4px' }}>
              {expandedFolders.has(node._id) ? '📂' : '📁'}
            </span>
          )}
          {node.type === 'file' && (
            <span style={{ marginRight: '4px' }}>📄</span>
          )}
          <span style={{ flex: 1 }}>{node.name}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFileDelete(node._id);
            }}
            style={{
              marginLeft: '8px',
              padding: '2px 4px',
              fontSize: '10px',
              border: 'none',
              borderRadius: '2px',
              backgroundColor: 'rgba(255,0,0,0.1)',
              cursor: 'pointer'
            }}
          >
            ×
          </button>
        </div>
        {node.type === 'folder' && expandedFolders.has(node._id) && (
          <div>
            {renderTree(node.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  const tree = buildTree(files);
  
  return (
    <div style={{ padding: '8px 0' }}>
      {renderTree(tree)}
    </div>
  );
}