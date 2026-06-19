import React, { useEffect, useContext } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack, 
  Chip 
} from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const AmazonRds = () => {
  const { darkMode } = useContext(ThemeContext);
  useEffect(() => {
    // Asegurarse de que el scroll se resetee cuando el componente se monte
    const mainElement = document.querySelector('main');
    if (mainElement) {
      requestAnimationFrame(() => {
        mainElement.scrollTop = 0;
      });
    }
  }, []);

  const features = [
    {
      title: "Base de Datos en la Nube",
      icon: <CloudQueueIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Servicio de base de datos completamente administrado por Amazon",
        "Accesible desde cualquier lugar con conexión a internet",
        "Ideal para desarrollo y pruebas sin necesidad de infraestructura local",
        "Perfecta para colaboración en equipo y desarrollo distribuido"
      ]
    },
    {
      title: "Ventajas para la Biblioteca Digital",
      icon: <StorageIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Almacenamiento seguro de datos bibliográficos",
        "Fácil escalabilidad según crezca la biblioteca",
        "Respaldos automáticos de la información",
        "Alta disponibilidad y rendimiento consistente"
      ]
    }
  ];

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Amazon RDS (Servicio de Base de Datos Relacional)
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',  
          color: 'white' }}>
          <Stack direction="row" spacing={1}>
            <Chip label="MySQL" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
            <Chip label="Cloud" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
            <Chip label="Escalable" sx={{ bgcolor: '#FFE8E8', color: '#7F1A1A' }} />
            <Chip label="Seguro" sx={{ bgcolor: '#82b1ff', color: '#002171' }} />
          </Stack>
        </Box>

        {features.map((feature, index) => (
          <Box key={index} sx={{ p: 3 }}>
            <Stack direction="row" alignItems="flex-start" spacing={2}>
              {feature.icon}
              <Box>
                <Typography variant="h6" gutterBottom>{feature.title}</Typography>
                <Stack spacing={1}>
                  {feature.content.map((item, i) => (
                    <Typography key={i}>{item}</Typography>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Box>
        ))}
      </Paper>
    </Box>
  );
};

export default AmazonRds; 