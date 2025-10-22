import React, { useState, useMemo, useEffect } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";
import FileExplorer from "./components/FileExplorer";
import Editor from "./components/Editor";
import Topbar from "./components/Topbar";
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
  "/src/App.js": `export default function App(){ return <div style={{padding:20}}>Hello CipherStudio</div>; }`
};

// Load saved project or default
const savedProject = (() => {
  try {
    return JSON.parse(localStorage.getItem("cipherstudio:project:local"));
  } catch {
    return null;
  }
})();

export default function App() {
  const [project, setProject] = useState(savedProject || { 
    id: "local", 
    name: "MyProject", 
    files: defaultFiles 
  });
  const [activeFile, setActiveFile] = useState(Object.keys(project.files)[0]);

  const sandpackFiles = useMemo(() => {
    const mapped = {};
    Object.entries(project.files).forEach(([path, content]) => {
      mapped[path.startsWith("/") ? path.slice(1) : path] = content;
    });
    return mapped;
  }, [project]);

  function updateFile(path, content) {
    setProject(p => ({ ...p, files: { ...p.files, [path]: content } }));
  }

  function deleteFile(path) {
    const newFiles = { ...project.files };
    delete newFiles[path];
    setProject(p => ({ ...p, files: newFiles }));
    if (activeFile === path) {
      setActiveFile(Object.keys(newFiles)[0] || null);
    }
  }

  // Autosave feature
  const AUTOSAVE = true;
  useEffect(() => {
    if (AUTOSAVE) {
      const timeout = setTimeout(() => {
        localStorage.setItem(`cipherstudio:project:${project.id}`, JSON.stringify(project));
        console.log("Project autosaved");
      }, 800);
      return () => clearTimeout(timeout);
    }
  }, [project]);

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
      overflow: "hidden"
    }}>
      {/* File Explorer */}
      <div style={{ 
        borderRight: "1px solid #e1e4e8", 
        backgroundColor: "#f6f8fa",
        height: "100vh",
        overflow: "hidden"
      }}>
        <FileExplorer 
          project={project} 
          activeFile={activeFile}
          setActiveFile={setActiveFile} 
          onDeleteFile={deleteFile}
        />
      </div>
      
      {/* Code Editor Panel */}
      <div style={{ 
        borderRight: "1px solid #e1e4e8", 
        display: "flex", 
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden"
      }}>
        <Topbar project={project} activeFile={activeFile} />
        <Editor
          path={activeFile}
          content={project.files[activeFile]}
          onChange={(c) => updateFile(activeFile, c)}
          files={sandpackFiles}
        />
      </div>

      {/* Live Preview Panel */}
      <div style={{ 
        height: "100vh", 
        overflow: "hidden",
        display: "flex",
        flexDirection: "column"
      }}>
        <Sandpack
          template="react"
          files={sandpackFiles}
          options={{
            showConsole: false,
            showNavigator: true,
            autorun: true,
            showLineNumbers: true,
            showTabs: true,
            closableTabs: true,
            editorWidthPercentage: 0,
            layout: "preview"
          }}
          theme="light"
          style={{ height: "100%", width: "100%" }}
        />
      </div>
    </div>
  );
}
