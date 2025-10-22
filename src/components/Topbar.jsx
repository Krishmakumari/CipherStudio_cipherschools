export default function Topbar({ project, activeFile, onSaveProject, user, onLogout, colors, theme, onToggleTheme }) {
  function handleSave() {
    // Save to localStorage as backup
    localStorage.setItem(`cipherstudio:project:${project.id}`, JSON.stringify(project));
    // Call backend save function
    onSaveProject();
  }

  return (
    <div style={{ 
      padding: "8px 16px", 
      borderBottom: `1px solid ${colors.border}`, 
      display: "flex", 
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: colors.background,
      minHeight: "40px"
    }}>
      <div style={{ 
        fontSize: "13px", 
        color: colors.textSecondary,
        fontWeight: "500"
      }}>
        <span>{activeFile ? activeFile.replace(/^\//, '') : 'No file selected'}</span>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button 
          onClick={onToggleTheme}
          style={{
            padding: "4px 12px",
            fontSize: "12px",
            border: `1px solid ${colors.border}`,
            borderRadius: "3px",
            backgroundColor: colors.surface,
            color: colors.text,
            cursor: "pointer"
          }}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <button 
          onClick={handleSave}
          style={{
            padding: "4px 12px",
            fontSize: "12px",
            border: `1px solid ${colors.border}`,
            borderRadius: "3px",
            backgroundColor: colors.success,
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Save
        </button>
      </div>
    </div>
  );
}