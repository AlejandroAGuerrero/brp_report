import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import DocumentScannerIcon from '@mui/icons-material/DocumentScanner';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';

const ObjectiveScope = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Objetivos y Alcances de BARPE AI
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Sección Principal */}
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <TrackChangesIcon />
            <Box>
              <Typography variant="h6">Nuestros Objetivos</Typography>
              <Typography variant="body2">
                Transformando la gestión bibliotecaria con inteligencia artificial
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Reconocimiento Visual */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AutoStoriesIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Reconocimiento Visual Inteligente</Typography>
              <Typography sx={{ mb: 2 }}>
                Nuestro sistema actúa como un bibliotecario con "visión aumentada", capaz de:
              </Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Identificación de Portadas:</strong> Reconoce automáticamente títulos, autores y elementos visuales.
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Análisis de Contenido:</strong> Interpreta imágenes y diagramas dentro de los libros.
                </Typography>
                <Typography variant="body1">
                  <strong>• Catalogación Automática:</strong> Organiza los libros por características visuales y temáticas.
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Transcripción Digital */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <DocumentScannerIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Transcripción Digital Avanzada</Typography>
              <Typography sx={{ mb: 2 }}>
                Convertimos contenido físico en digital con precisión sobrehumana:
              </Typography>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Velocidad Excepcional:</strong> Procesa cientos de páginas en minutos.
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Alta Precisión:</strong> Maneja diferentes tipos de letra y formatos.
                </Typography>
                <Typography variant="body1">
                  <strong>• Preservación Digital:</strong> Mantiene la estructura y formato original del contenido.
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Búsqueda Semántica */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <ManageSearchIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Búsqueda Semántica Inteligente</Typography>
              <Typography sx={{ mb: 2 }}>
                Un sistema de búsqueda que entiende el significado detrás de las palabras:
              </Typography>
              
              <Box sx={{ 
                bgcolor: '#e3f2fd', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #90caf9',
                mb: 2 
              }}>
                <Typography variant="body2" gutterBottom>
                  <strong>Ejemplo Práctico:</strong>
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Si buscas "novelas sobre el tiempo", encontrarás:
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ "La máquina del tiempo" de H.G. Wells
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ "Crónica de una muerte anunciada" (por su manejo temporal)
                </Typography>
                <Typography variant="body2">
                  ✨ Otros libros relacionados con viajes en el tiempo o narrativas no lineales
                </Typography>
              </Box>

              <Typography variant="h6" gutterBottom>Alcances del Sistema</Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #e0e0e0' 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  • Procesamiento de grandes colecciones de libros
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  • Integración con sistemas bibliotecarios existentes
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  • Actualización continua del conocimiento
                </Typography>
                <Typography variant="body1">
                  • Adaptación a diferentes tipos de bibliotecas y colecciones
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default ObjectiveScope; 