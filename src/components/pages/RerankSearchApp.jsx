import React, { useState, useContext } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack, 
  Chip,
  Button
} from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import SearchIcon from '@mui/icons-material/Search';
import StorageIcon from '@mui/icons-material/Storage';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import CodeIcon from '@mui/icons-material/Code';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const RerankSearchApp = () => {
  const { darkMode } = useContext(ThemeContext);
  const features = [
    {
      title: "Sistema de Autenticación",
      icon: <LoginIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Login seguro con usuario y contraseña",
        "Gestión de sesiones con JWT",
        "Protección de rutas privadas",
        "Panel de administración de usuarios"
      ]
    },
    {
      title: "Motor de Búsqueda Semántica",
      icon: <SearchIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Búsqueda avanzada con embeddings de Cohere",
        "Indexación vectorial en Pinecone",
        "Reordenamiento de resultados con Rerank",
        "Filtros contextuales inteligentes"
      ]
    },
    {
      title: "Integración de Servicios",
      icon: <IntegrationInstructionsIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Conexión con API de Cohere para generación de embeddings",
        "Gestión de índices vectoriales en Pinecone",
        "Procesamiento de resultados con Rerank",
        "Sistema de caché para optimización"
      ]
    },
    {
      title: "Liga a sistema de busqueda",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: [
        <Button 
          key="github-link"
          href="http://3.132.62.94:3000/login" 
          target="_blank"
          startIcon={<CodeIcon />}
          sx={{ textTransform: 'none' }}
        >
          Ver sistema de busqueda
        </Button>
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
        Aplicación de Búsqueda Semántica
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
            <Chip label="React" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
            <Chip label="Node.js" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
            <Chip label="Material UI" sx={{ bgcolor: '#FFE8E8', color: '#7F1A1A' }} />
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

export default RerankSearchApp; 