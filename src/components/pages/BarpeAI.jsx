import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

const BarpeAI = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        BARPE AI: Tu Biblioteca Digital Inteligente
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
            <SmartToyIcon />
            <Box>
              <Typography variant="h6">¿Qué es BARPE AI?</Typography>
              <Typography variant="body1">
                Tu asistente inteligente para explorar y gestionar bibliotecas digitales
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Descripción General */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AutoStoriesIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Una Biblioteca que Entiende tus Necesidades</Typography>
              <Typography>
                BARPE AI es como tener un bibliotecario experto disponible 24/7, que no solo conoce todos los libros, 
                sino que también puede "ver" y entender sus contenidos. Utilizando tecnología de inteligencia artificial, 
                BARPE AI hace que encontrar y explorar libros sea más fácil que nunca.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Capacidades Principales */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <RocketLaunchIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Qué puede hacer BARPE AI?</Typography>
              
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>🔍 Identificación Inteligente</strong><br/>
                  Reconoce automáticamente libros por sus portadas y páginas, como si tuviera "ojos mágicos" 
                  que pueden leer y entender cualquier texto o imagen.
                </Typography>

                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>📝 Transcripción Automática</strong><br/>
                  Convierte páginas escaneadas en texto digital, como si tuvieras un equipo de 
                  transcriptores trabajando a velocidad sobrehumana.
                </Typography>

                <Typography variant="body1">
                  <strong>🎯 Búsqueda Semántica</strong><br/>
                  Encuentra libros y contenidos relacionados incluso cuando no uses las palabras exactas, 
                  entendiendo el significado detrás de tu búsqueda.
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default BarpeAI; 