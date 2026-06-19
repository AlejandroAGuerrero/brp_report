import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { Box } from '@mui/material';
import ThemeToggleButton from '../ThemeToggleButton';
import EstadisticasToggleButton from '../EstadisticasToggleButton';

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Box sx={{ display: 'flex', position: 'relative' }}>
      {/* Sidebar */}
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
      
      {/* Navbar */}
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />
      
      {/* Contenido principal */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          marginLeft: isOpen ? '250px' : '70px',
          marginTop: '64px', // Altura de la navbar
          transition: 'margin-left 0.3s ease',
          padding: '20px',
          width: `calc(100% - ${isOpen ? '250px' : '70px'})`,
          minHeight: 'calc(100vh - 64px)', // Altura completa menos la navbar
        }}
      >
        {children}
      </Box>
     
      {/* Botón flotante para estadísticas */}
      <EstadisticasToggleButton />

      {/* Botón flotante para cambiar el tema */}
      <ThemeToggleButton />
    </Box>
  );
};

export default Layout;