import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const CalidadDescripcionesProblemaMetricas = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Métricas Utilizadas en Evaluación de Calidad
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
          label="FASE 3: MÉTRICAS DE EVALUACIÓN" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#f39c12',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mt: 3 }}>
          <AssessmentIcon sx={{ color: '#f39c12', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Establecimiento de Métricas Objetivas</Typography>
            <Typography variant="body1" paragraph>
              Tras identificar los criterios generales y los desafíos específicos, el siguiente paso fue establecer métricas concretas que permitieran evaluar la calidad de las descripciones generadas de manera objetiva y cuantificable:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#fff8e1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 3
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Precisión factual:</strong> Porcentaje de elementos visuales principales correctamente identificados.
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Integridad contextual:</strong> Capacidad para incluir información relevante sobre el autor, época o estilo.
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Relevancia descriptiva:</strong> Acierto en determinar qué elementos merecían ser descritos y cuáles eran secundarios.
              </Typography>
              <Typography variant="body1">
                <strong>• Utilidad informativa:</strong> Valor añadido de la descripción para comprender la imagen en su contexto.
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph>
              Estas métricas se aplicaban mediante evaluación manual y comparativa, enfrentando el desafío fundamental: lograr que las descripciones generadas proporcionaran una representación precisa y significativa del contenido visual, complementando así la experiencia del usuario con información relevante que pudiera no ser inmediatamente evidente.
            </Typography>
            
            {/* Indicador visual de transición al proceso */}
            <Box sx={{ 
              width: '100%', 
              display: 'flex', 
              justifyContent: 'center', 
              mt: 3,
              mb: 2
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center' 
              }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>
                  Transición a la Fase de Soluciones
                </Typography>
                <Typography variant="body2" sx={{ fontStyle: 'italic', mb: 1, textAlign: 'center' }}>
                  Con criterios, desafíos y métricas definidos, procedimos a desarrollar metodologías para mejorar la calidad
                </Typography>
                <ArrowDownwardIcon sx={{ color: '#f39c12', fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default CalidadDescripcionesProblemaMetricas; 