import React, { useContext } from 'react';
import { IconButton, Tooltip, Box } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { ThemeContext } from '../context/ThemeContext';

const ThemeToggleButton = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: 9999,
        backgroundColor: darkMode === 1 ? 'rgba(30, 30, 30, 0.9)' : 'rgba(255, 255, 255, 0.9)',
        borderRadius: '50%',
        boxShadow: '0 3px 12px rgba(0, 0, 0, 0.5)',
        transition: 'all 0.3s ease',
        transform: 'scale(1.1)'
      }}
    >
      <Tooltip 
        title={darkMode === 1 ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        placement="left"
        arrow
      >
        <IconButton
          onClick={toggleTheme}
          color="inherit"
          aria-label="toggle theme"
          sx={{
            p: 1.5,
            color: darkMode === 1 ? '#fff' : '#333',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: darkMode === 1 ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
              transform: 'scale(1.1)'
            }
          }}
        >
          {darkMode === 1 ? <Brightness7Icon fontSize="medium" /> : <Brightness4Icon fontSize="medium" />}
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default ThemeToggleButton; 