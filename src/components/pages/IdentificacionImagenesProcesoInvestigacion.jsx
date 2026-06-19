import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const IdentificacionImagenesProcesoInvestigacion = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Investigación y Análisis de Pruebas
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
          label="FASE 4: PROCESO DE INVESTIGACIÓN" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#3498db',
            color: 'white',
            fontWeight: 'bold'
          }}
        />

        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <SchoolIcon sx={{ color: '#2980b9', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Investigación y Análisis</Typography>
            <Typography variant="body1" paragraph>
              Tras identificar los desafíos, investigamos las mejores prácticas para la identificación visual en documentos históricos, centrándonos en:
            </Typography>
            
            <ul>
              <li>
                <Typography>
                  <strong>Análisis de casos:</strong> Revisión de páginas con errores para entender los patrones de falla.
                </Typography>
              </li>

              <li>
                <Typography>
                  <strong>Consultas a modelos de IA:</strong> Obtención de recomendaciones para mejorar la clasificación.
                </Typography>
              </li>
            </ul>
            
            <Box sx={{ 
              bgcolor: '#e8f4fd', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #bbdefb',
              mb: 3 
            }}>
              <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 'bold' }}>
                Principales hallazgos:
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Conjunto de datos balanceado:</strong> Se determinó que un conjunto ideal debería contener 75 páginas con imágenes y 75 sin imágenes para un entrenamiento óptimo.
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Necesidad de ejemplos negativos claros (marcas de agua, elementos decorativos).
              </Typography>
              <Typography variant="body1">
                • Ventaja de modelos de visión especializados sobre modelos generales para esta tarea.
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph>
              El análisis reveló tres patrones clave de fallos:
            </Typography>
            
            <ul>
              <li>
                <Typography>
                  <strong>Tamaño:</strong> Los elementos pequeños solían ser falsos positivos.
                </Typography>
              </li>
              <li>
                <Typography>
                  <strong>Ubicación:</strong> Elementos en márgenes tendían a ser decorativos.
                </Typography>
              </li>
              <li>
                <Typography>
                  <strong>Repetición:</strong> Elementos idénticos en múltiples páginas generalmente eran marcas de agua.
                </Typography>
              </li>
            </ul>
            
            <Typography variant="body1">
              Estos hallazgos fueron fundamentales para definir criterios precisos de identificación de imágenes relevantes.
            </Typography>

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
                  Continúa a fase: Técnicas de Entrenamiento
                </Typography>
                <ArrowDownwardIcon sx={{ color: '#3498db', fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default IdentificacionImagenesProcesoInvestigacion; 