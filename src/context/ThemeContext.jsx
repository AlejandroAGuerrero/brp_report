import React, { createContext, useState, useEffect, useContext } from 'react';

export const ThemeContext = createContext();

// Hook personalizado para usar el contexto del tema
export const useThemeContext = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  // Comprobar si hay un valor en localStorage, si no, usar el tema claro por defecto
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : 0;
  });

  // Actualizar el localStorage y aplicar clase al body cuando cambie el modo
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    
    // Aplicar clase al body para cambiar estilos globales
    if (darkMode === 1) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Función para alternar entre modos
  const toggleTheme = () => {
    setDarkMode(prevMode => prevMode === 1 ? 0 : 1);
  };

  // Valores de tema para diferentes componentes
  const themeColors = {
    // Colores primarios
    primary: darkMode === 1 ? '#90caf9' : '#4070F4',
    secondary: darkMode === 1 ? '#ce93d8' : '#6E8EF7',
    
    // Fondos
    background: darkMode === 1 ? '#121212' : '#ffffff',
    paper: darkMode === 1 ? '#1e1e1e' : '#ffffff',
    cardHeader: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
    
    // Elementos
    divider: darkMode === 1 ? '#444' : '#bbdefb',
    chip: darkMode === 1 ? '#333' : '#e3f2fd',
    progressBg: darkMode === 1 ? '#333' : '#e0e0e0',
    avatar: darkMode === 1 ? '#1e2a3a' : '#f0f8ff',
    
    // Textos
    text: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
    subtext: darkMode === 1 ? '#bdbdbd' : '#546e7a',
    
    // Gradientes
    gradient: darkMode === 1 
      ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
      : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)'
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, themeColors }}>
      {children}
    </ThemeContext.Provider>
  );
}; 