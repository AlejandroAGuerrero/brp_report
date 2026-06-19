import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import DocumentScannerIcon from '@mui/icons-material/DocumentScanner';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SpeedIcon from '@mui/icons-material/Speed';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Ocr = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        OCR: Los Ojos Digitales de Nuestra Biblioteca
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
            <DocumentScannerIcon />
            <Box>
              <Typography variant="h6">¿Qué es OCR?</Typography>
              <Typography variant="body2">
                Reconocimiento Óptico de Caracteres
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Explicación Simple */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AutoStoriesIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography sx={{ mb: 2 }}>
                Imagina tener un asistente mágico que puede leer cualquier texto impreso y convertirlo 
                instantáneamente en texto digital que tu computadora puede entender. Eso es exactamente lo 
                que hace el OCR: convierte las imágenes de páginas de libros en texto que se puede buscar, 
                copiar y editar, como si siempre hubiera sido digital.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Ejemplo Simple */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SpeedIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Por qué lo usamos?</Typography>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                  <CheckCircleIcon sx={{ color: '#4070F4' }} />
                  <Typography>
                    Convierte miles de páginas de libros en minutos
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                  <CheckCircleIcon sx={{ color: '#4070F4' }} />
                  <Typography>
                    Permite buscar palabras específicas en todos los libros
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                  <CheckCircleIcon sx={{ color: '#4070F4' }} />
                  <Typography>
                    Hace que los libros antiguos sean accesibles digitalmente
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                  <CheckCircleIcon sx={{ color: '#4070F4' }} />
                  <Typography>
                    Ayuda a preservar el conocimiento para futuras generaciones
                  </Typography>
                </Stack>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Ocr; 