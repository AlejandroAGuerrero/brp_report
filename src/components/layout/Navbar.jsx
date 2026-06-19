import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import { ThemeContext } from '../../context/ThemeContext';
import SearchBarNavbar from '../SearchBarNavbar';

const Navbar = ({ isOpen, setIsOpen }) => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${isOpen ? '250px' : '70px'})`,
        marginLeft: isOpen ? '250px' : '70px',
        transition: 'width 0.3s ease, margin-left 0.3s ease',
        background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #0d47a1 0%, #2196f3 100%)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        zIndex: 1200,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
          opacity: 0.1,
          animation: 'moveBackground 20s linear infinite',
        },
        '@keyframes moveBackground': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '100% 100%' }
        },
      }}
    >
      <Toolbar sx={{ 
        minHeight: '64px !important',
        padding: '0 24px',
        position: 'relative',
        zIndex: 1
      }}>
        
        {/* Título de la página o breadcrumb */}
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            flexGrow: 1,
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            display: { xs: 'none', md:'block' }
          }}
        >
          Tu biblioteca inteligente
        </Typography>

        {/* Contenedor para los elementos de la derecha */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 2 
        }}>
          {/* SearchBar en la esquina superior derecha */}
          <Box sx={{ 
            width: { xs: '200px', md: '300px'},
            display: 'block' 
          }}>
            <SearchBarNavbar items={[]} />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;