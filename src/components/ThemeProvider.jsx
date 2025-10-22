import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const themes = {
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

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const currentTheme = themes[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors: currentTheme }}>
      <div style={{ 
        backgroundColor: currentTheme.background,
        color: currentTheme.text,
        minHeight: '100vh'
      }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}