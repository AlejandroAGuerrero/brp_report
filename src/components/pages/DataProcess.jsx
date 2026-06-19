import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import DataObjectIcon from '@mui/icons-material/DataObject';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import PsychologyIcon from '@mui/icons-material/Psychology';
import TimelineIcon from '@mui/icons-material/Timeline';

const DataProcess = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Proceso de Datos en BARPE AI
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
            <DataObjectIcon />
            <Box>
              <Typography variant="h6">Evolución del Procesamiento de Datos</Typography>
              <Typography variant="body2">
                De OCR básico a Inteligencia Artificial Avanzada
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Primera Fase */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <TimelineIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Fase Inicial: Desafíos del OCR</Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography paragraph>
                  <strong>Retos Encontrados:</strong>
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  • Caracteres irreconocibles en el texto
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  • Fragmentos incompletos de información
                </Typography>
                <Typography>
                  • Baja calidad en el reconocimiento de texto
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Proceso de Mejora */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AutoFixHighIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Evolución del Proceso</Typography>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>1. Primera Solución:</strong><br/>
                  Exploración de Abby OCR - Resultados prometedores pero costos elevados
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>2. Solución Intermedia:</strong><br/>
                  Implementación de OpenAI como corrector de textos OCR
                </Typography>
                <Typography variant="body1">
                  <strong>3. Solución Final:</strong><br/>
                  Transcripción directa con IA, alcanzando precisión del 80-85%
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Procesamiento de Imágenes */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PsychologyIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Procesamiento Inteligente de Imágenes</Typography>
              <Typography sx={{ mb: 2 }}>
                Sistema dual de procesamiento para mayor precisión:
              </Typography>
              
              <Box sx={{ 
                bgcolor: '#e3f2fd', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #90caf9' 
              }}>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>🔍 Identificación:</strong><br/>
                  Modelo especializado en detectar páginas que contienen imágenes relevantes
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <strong>📝 Descripción:</strong><br/>
                  Modelo dedicado a generar descripciones detalladas de las imágenes identificadas
                </Typography>
                <Typography variant="body1">
                  <strong>🎯 Próximo Paso:</strong><br/>
                  Implementación de entrenamiento especializado para alcanzar precisión superior al 95%
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default DataProcess; 