import React from 'react';
import { Typography, Box, Paper, Stack, Link, Chip } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import TableChartIcon from '@mui/icons-material/TableChart';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const CalidadDescripcionesProcesoValidacion = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Validación de Resultados
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        position: 'relative'
      }}>
        {/* Indicador de fase */}
        <Chip 
          label="FASE 5: VALIDACIÓN DE RESULTADOS" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#9c27b0',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <VerifiedIcon sx={{ color: '#9c27b0', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Proceso de Validación Sistemático</Typography>
            <Typography variant="body1" paragraph>
              El proceso de validación para las descripciones incorporó ciclos continuos de verificación y evaluación. La revisión constante de las descripciones permitió refinar progresivamente su calidad, aspecto crítico considerando su impacto directo en la experiencia de los usuarios finales. Implementamos un enfoque de validación en múltiples etapas:
            </Typography>

            <Box sx={{ 
              bgcolor: '#f3e5f5', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e1bee7',
              mb: 2 
            }}>
              <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
                Validación Interna
              </Typography>
              <Typography variant="body1" paragraph>
                El equipo de desarrollo realizó revisiones cruzadas de las descripciones generadas, verificando su precisión, coherencia y adherencia a la estructura definida. Se identificaron patrones comunes de error que sirvieron para refinar el modelo.
              </Typography>
            </Box>
            
            {/* Indicador visual de continuación */}
            <Box sx={{ 
              width: '100%', 
              display: 'flex', 
              justifyContent: 'center', 
              mt: 3
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center' 
              }}>
                <Typography variant="subtitle1" sx={{ fontStyle: 'italic', mb: 1 }}>
                  Continúa a la siguiente fase
                </Typography>
                <ArrowDownwardIcon sx={{ color: '#9c27b0', fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default CalidadDescripcionesProcesoValidacion; 