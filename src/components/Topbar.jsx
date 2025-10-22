export default function Topbar({ project, activeFile }) {
  function saveProject() {
    localStorage.setItem(`cipherstudio:project:${project.id}`, JSON.stringify(project));
    alert("Project saved locally!");
  }

  return (
    <div style={{ 
      padding: "8px 16px", 
      borderBottom: "1px solid #e1e4e8", 
      display: "flex", 
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "#fff",
      minHeight: "40px"
    }}>
      <div style={{ 
        fontSize: "13px", 
        color: "#586069",
        fontWeight: "500"
      }}>
        {activeFile ? activeFile.replace(/^\//, '') : 'No file selected'}
      </div>
      <button 
        onClick={saveProject}
        style={{
          padding: "4px 12px",
          fontSize: "12px",
          border: "1px solid #d1d5da",
          borderRadius: "3px",
          backgroundColor: "#28a745",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        Save
      </button>
    </div>
  );
}