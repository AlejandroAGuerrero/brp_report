import React, { useState } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack, 
  Button,
  Chip
} from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import ApiIcon from '@mui/icons-material/Api';
import SecurityIcon from '@mui/icons-material/Security';
import SearchIcon from '@mui/icons-material/Search';
import StorageIcon from '@mui/icons-material/Storage';

const ApiNode = () => {
  const [open, setOpen] = useState(false);

  const features = [
    {
      title: "Endpoints de Datos",
      icon: <StorageIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Endpoints para obtención de textos limpios",
        "Endpoints para login y registro de usuarios",
        "Endpoints para registro y obtención de busquedas",
        "Endpoints para registro y obtención de resultados de busquedas",
        "Endpoints para registro y obtención de resultados de rerank",
      ]
    },
    {
      title: "Sistema de Búsqueda Semántica",
      icon: <SearchIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Registro de score de busquedas",
        "Registro de score de rerank",
        "Filtrado de busquedas por usuario",
        "Filtrado de busquedas por fecha",
        "Filtrado de busquedas por criterio de busqueda",
      ]
    },
    {
      title: "Seguridad",
      icon: <SecurityIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Sistema de autenticación JWT",
        "Control de acceso basado en roles",
        "Protección contra ataques comunes",
        "Validación de datos y sanitización"
      ]
    },
    {
      title: "API",
      icon: <ApiIcon sx={{ color: '#4070F4' }} />,
      content: [
        <Button 
          key="github-link"
          href="https://github.com/efinfo/barpe-report.git" 
          target="_blank"
          startIcon={<CodeIcon />}
          sx={{ textTransform: 'none' }}
        >
          Ver documentación en GitHub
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
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        API Dedicada
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" spacing={1}>
            <Chip label="Node.js" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
            <Chip label="Express" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
            <Chip label="JWT" sx={{ bgcolor: '#FFE8E8', color: '#7F1A1A' }} />
            <Chip label="Nodemon" sx={{ bgcolor: '#82b1ff', color: '#7F1A1A' }} />
            <Chip label="MySQL" sx={{ bgcolor: '#e6ee9c', color: '#7F1A1A' }} />
            <Chip label="Cursor" sx={{ bgcolor: '#7cb342', color: '#7F1A1A' }} />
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

export default ApiNode; 