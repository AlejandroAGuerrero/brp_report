import React, { useContext } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack, 
  Chip 
} from '@mui/material';
import DataObjectIcon from '@mui/icons-material/DataObject';
import SearchIcon from '@mui/icons-material/Search';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const ServicioBarpe = () => {
  const { darkMode } = useContext(ThemeContext);
  const features = [
    {
      title: "Extracción de Datos",
      icon: <AutoStoriesIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Recopilación automática de información de cada libro",
        "Extracción de metadatos como título, autor y categoría",
        "Procesamiento libro por libro de manera sistemática",
        "Generación de identificadores únicos para cada obra"
      ]
    },
    {
      title: "Estructura de Datos",
      icon: <DataObjectIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Organización de información en formato JSON estandarizado",
        "Almacenamiento de datos clave como título, autor y categoría",
        "Registro del año y mes de edición para referencia histórica",
        "Vinculación con archivos PDF originales mediante rutas seguras"
      ]
    },
    {
      title: "Preparación para Búsqueda Semántica",
      icon: <SearchIcon sx={{ color: '#4070F4' }} />,
      content: [
        "Procesamiento del contenido para búsquedas inteligentes",
        "Identificación y descripción detallada de cada libro",
        "Transcripción de contenido para análisis semántico",
        "Optimización para encontrar información relevante más allá de coincidencias exactas"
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
        Servicio BARPE (Procesamiento de Datos Bibliográficos)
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
            <Chip label="JSON" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
            <Chip label="API" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
            <Chip label="Biblioteca Digital" sx={{ bgcolor: '#FFE8E8', color: '#7F1A1A' }} />
            <Chip label="Búsqueda Semántica" sx={{ bgcolor: '#82b1ff', color: '#002171' }} />
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography variant="body1" paragraph>
            El Servicio BARPE es una herramienta especializada que prepara y organiza la información de los libros de la biblioteca digital para realizar búsquedas inteligentes. Este servicio actúa como un bibliotecario digital que procesa y cataloga cada libro de manera sistemática.
          </Typography>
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

        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 2 }}>
            Estructura de Datos JSON:
          </Typography>
          <Paper sx={{ p: 2, bgcolor: '#f5f5f5' }}>
            <pre style={{ margin: 0, overflow: 'auto' }}>
              {JSON.stringify({
                id_externo: "Identificador único del libro",
                titulo: "Título del libro",
                autor: "Autor del libro",
                categoria: "Categoría o tema",
                ruta_pdf: "Ubicación del archivo PDF",
                digest: "Resumen o hash del contenido",
                editionyear: "Año de edición",
                monthedition: "Mes de edición"
              }, null, 2)}
            </pre>
          </Paper>
        </Box>
      </Paper>
    </Box>
  );
};

export default ServicioBarpe; 