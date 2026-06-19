import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import SpeedIcon from '@mui/icons-material/Speed';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import ScheduleIcon from '@mui/icons-material/Schedule';

const BusquedaSemanticaObjetivo = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Objetivo de la Búsqueda Semántica en la Biblioteca Digital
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
            <AutoStoriesIcon />
            <Box>
              <Typography variant="h6">Transformando la Experiencia de Búsqueda</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Objetivo Principal */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <TaskAltIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Objetivo Principal</Typography>
              <Typography>
                Proporcionar una herramienta de búsqueda moderna y eficiente que mejore significativamente 
                la experiencia del usuario al acceder a la información de la biblioteca digital, superando 
                las limitaciones de los sistemas tradicionales.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Ventajas de Velocidad */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SpeedIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Rendimiento Mejorado</Typography>
              <Typography>
                • Búsquedas rápidas y eficientes con respuestas instantáneas<br/>
                • Eliminación de tiempos de espera prolongados<br/>
                • Sistema estable que no requiere reinicios frecuentes<br/>
                • Procesamiento optimizado de consultas
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Precisión de Resultados */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CompareArrowsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Alta Precisión en Resultados</Typography>
              <Typography>
                • Resultados con alta coincidencia semántica<br/>
                • No requiere coincidencias exactas de palabras<br/>
                • Comprensión contextual de las búsquedas<br/>
                • Ranking inteligente de resultados relevantes
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Superación de Limitaciones */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <ScheduleIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Superación del Sistema Anterior</Typography>
              <Typography>
                A diferencia del antiguo sistema Solr, la búsqueda semántica ofrece:
              </Typography>
              <Typography component="div" sx={{ pl: 2, mt: 1 }}>
                • No más necesidad de coincidencias exactas de frases<br/>
                • Eliminación de reinicios del sistema<br/>
                • Mayor estabilidad y confiabilidad<br/>
                • Experiencia de usuario más fluida y natural
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default BusquedaSemanticaObjetivo; 