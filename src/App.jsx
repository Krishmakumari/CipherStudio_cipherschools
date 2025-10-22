import React, { useState, useMemo, useEffect } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import FileExplorer from "./components/FileExplorer";
import Editor from "./components/Editor";
import Topbar from "./components/Topbar";
import Auth from "./components/Auth";
import "./App.css";

// Reset default styles
if (typeof document !== 'undefined') {
  document.body.style.margin = '0';
  document.body.style.padding = '0';
  document.body.style.overflow = 'hidden';
}

const defaultFiles = {
  "/package.json": `{
    "name": "cipher-project",
    "version": "1.0.0",
    "dependencies": { "react": "18.2.0", "react-dom": "18.2.0" }
  }`,
  "/public/index.html": "<div id='root'></div>",
  "/src/index.js": `import React from 'react'; import { createRoot } from 'react-dom/client'; import App from './App'; createRoot(document.getElementById('root')).render(<App />);`,
  "/src/App.js": `import React, { useState, useEffect } from 'react';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  
  useEffect(() => {
    const checkTheme = () => {
      const theme = document.body.getAttribute('data-theme');
      setIsDark(theme === 'dark');
    };
    
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <div style={{
      padding: 20,
      color: isDark ? '#ffffff' : '#24292e',
      backgroundColor: isDark ? '#0d1117' : '#ffffff',
      minHeight: '100vh'
    }}>
      Hello CipherStudio
    </div>
  );
}`
};

const themes = {
  light: {
    background: '#ffffff',
    surface: '#f6f8fa',
    border: '#e1e4e8',
    text: '#24292e',
    textSecondary: '#586069',
    primary: '#0366d6',
    success: '#28a745',
    danger: '#dc3545'
  },
  dark: {
    background: '#0d1117',
    surface: '#161b22',
    border: '#30363d',
    text: '#f0f6fc',
    textSecondary: '#8b949e',
    primary: '#58a6ff',
    success: '#3fb950',
    danger: '#f85149'
  }
};

export default function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [project, setProject] = useState({ 
    id: "local", 
    name: "MyProject", 
    files: defaultFiles 
  });
  const [activeFile, setActiveFile] = useState(Object.keys(defaultFiles)[0]);

  const colors = themes[theme];

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    // Update body data-theme for CSS targeting
    document.body.setAttribute('data-theme', newTheme);
  };

  // Set initial theme on body
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const sandpackFiles = useMemo(() => {
    const mapped = {};
    Object.entries(project.files).forEach(([path, content]) => {
      mapped[path.startsWith("/") ? path.slice(1) : path] = content;
    });
    return mapped;
  }, [project]);

  // Check if user is logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  function updateFileContent(path, content) {
    setProject(p => ({ ...p, files: { ...p.files, [path]: content } }));
  }

  function deleteFileHandler(path) {
    const newFiles = { ...project.files };
    delete newFiles[path];
    setProject(p => ({ ...p, files: newFiles }));
    
    if (activeFile === path) {
      setActiveFile(Object.keys(newFiles)[0] || null);
    }
  }

  function saveProjectHandler() {
    alert('Project saved!');
  }

  // Show auth if no user
  if (!user) {
    return <Auth onLogin={handleLogin} colors={colors} />;
  }

  return (
    <div style={{ 
      display: "grid", 
      gridTemplateColumns: "240px 1fr 1fr",
      height: "100vh",
      width: "100vw",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      fontSize: "14px",
      margin: 0,
      padding: 0,
      overflow: "hidden",
      backgroundColor: colors.background,
      color: colors.text
    }}>
      {/* File Explorer */}
      <div style={{ 
        borderRight: `1px solid ${colors.border}`, 
        backgroundColor: colors.surface,
        height: "100vh",
        overflow: "hidden"
      }}>
        <FileExplorer 
          project={project} 
          activeFile={activeFile}
          colors={colors}
          setActiveFile={setActiveFile} 
          onDeleteFile={deleteFileHandler}
          onSaveProject={saveProjectHandler}
        />
      </div>
      
      {/* Code Editor Panel */}
      <div style={{ 
        borderRight: `1px solid ${colors.border}`, 
        display: "flex", 
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: colors.background
      }}>
        <Topbar 
          project={project} 
          activeFile={activeFile} 
          user={user}
          colors={colors}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSaveProject={saveProjectHandler}
          onLogout={handleLogout}
        />
        <Editor
          path={activeFile}
          content={project.files[activeFile]}
          onChange={(c) => updateFileContent(activeFile, c)}
          files={sandpackFiles}
          colors={colors}
        />
      </div>

      {/* Live Preview Panel */}
      <div style={{ 
        height: "100vh", 
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        backgroundColor: colors.surface
      }}>
        {/* Welcome Header */}
        <div style={{
          padding: "8px 16px",
          borderBottom: `1px solid ${colors.border}`,
          backgroundColor: colors.background,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: "12px",
          flexShrink: 0
        }}>
          <span style={{ color: colors.text, fontSize: "14px" }}>
            Welcome, <span style={{ color: colors.primary }}>{user.name}</span>
          </span>
          <button
            onClick={handleLogout}
            style={{
              padding: "6px 12px",
              fontSize: "12px",
              border: `1px solid ${colors.border}`,
              borderRadius: "4px",
              backgroundColor: colors.danger,
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>
        
        <Sandpack
          key={theme}
          template="react"
          files={sandpackFiles}
          customSetup={{
            dependencies: {
              "react": "18.2.0",
              "react-dom": "18.2.0"
            }
          }}
          options={{
            showConsole: false,
            showNavigator: true,
            autorun: true,
            showLineNumbers: true,
            showTabs: true,
            closableTabs: true,
            editorWidthPercentage: 0,
            layout: "preview",
            editorHeight: "100%"
          }}
          theme={theme}
          style={{ height: "100%", width: "100%" }}
        />
      </div>
    </div>
  );
}