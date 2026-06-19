import React, { useState } from 'react';
import { IconButton, Tooltip, Box, Dialog, DialogTitle, DialogContent, Typography, IconButton as MuiIconButton } from '@mui/material';
import DataUsageIcon from '@mui/icons-material/DataUsage';
import CloseIcon from '@mui/icons-material/Close';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext.jsx';

const EstadisticasToggleButton = () => {
  const [openEstadisticas, setOpenEstadisticas] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  const handleToggleEstadisticas = () => {
    setOpenEstadisticas(!openEstadisticas);
  };

  const renderEstadisticasDialog = () => {
    return (
      <Dialog 
        open={openEstadisticas} 
        onClose={handleToggleEstadisticas} 
        maxWidth="xs" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 2,
            overflow: 'hidden'
          }
        }}
      >
        <DialogTitle sx={{ 
          background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white',
          display: 'flex',
          alignItems: 'center' 
        }}>
          <LibraryBooksIcon sx={{ mr: 1 }} />
          Estado del Proyecto
          <MuiIconButton
            aria-label="close"
            onClick={handleToggleEstadisticas}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: 'white'
            }}
          >
            <CloseIcon />
          </MuiIconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 2, pt: 3 }}>
          <Typography variant="body2">Información del estado del proyecto</Typography>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <>
      <Box
        sx={{
          position: 'fixed',
          bottom: '85px', // Ajustado para mejor separación
          right: '30px',
          zIndex: 9999,
          backgroundColor: darkMode === 1 ? 'rgba(30, 30, 30, 0.9)' : 'rgba(255, 255, 255, 0.9)',
          borderRadius: '50%',
          boxShadow: '0 3px 12px rgba(0, 0, 0, 0.5)',
          transition: 'all 0.3s ease',
          transform: 'scale(1.1)' // Reducido el tamaño
        }}
      >
        <Tooltip 
          title="Ver estadísticas del proyecto"
          placement="left"
          arrow
        >
          <IconButton
            onClick={handleToggleEstadisticas}
            color="inherit"
            aria-label="toggle estadísticas"
            sx={{
              p: 1.5, // Reducido el padding
              color: darkMode === 1 ? '#fff' : '#333',
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: darkMode === 1 ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)',
                transform: 'scale(1.1)'
              }
            }}
          >
            <DataUsageIcon fontSize="medium" /> {/* Cambiado a medium */}
          </IconButton>
        </Tooltip>
      </Box>
      {renderEstadisticasDialog()}
    </>
  );
};

export default EstadisticasToggleButton; 