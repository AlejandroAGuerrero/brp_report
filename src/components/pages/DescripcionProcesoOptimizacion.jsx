import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import ScrollToTop from '../ScrollToTop';

const DescripcionProcesoOptimizacion = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Optimización de Descripciones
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
          label="FASE 6: RESULTADOS FINALES" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#16a085',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mt: 3 }}>
          <CheckCircleIcon sx={{ color: '#16a085', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Optimización de Descripciones</Typography>
            <Typography variant="body1" paragraph>
              El proceso de entrenamiento permitió ajustar el modelo para generar descripciones más precisas y contextualmente relevantes:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              mb: 3 
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Mayor cobertura:</strong> Capacidad para detectar y describir todas las imágenes significativas en una página
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Filtrado inteligente:</strong> Discriminación efectiva entre elementos visuales relevantes y marcas de agua o decoraciones menores
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Descripciones unificadas:</strong> Mejor manejo de imágenes complejas, evitando fragmentación innecesaria
              </Typography>
              <Typography variant="body1">
                • <strong>Contextualización:</strong> Mayor capacidad para relacionar la imagen con su contexto histórico o cultural
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              El refinamiento de este proceso de generación de descripciones se tradujo en un aumento significativo en la calidad y utilidad de la información extraída, mejorando directamente la experiencia del usuario final al interactuar con el contenido digitalizado.
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#fff8e1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 3
            }}>
              <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                "La clave para mejorar las descripciones no estaba solo en la tecnología utilizada, sino en comprender profundamente los tipos de errores que se presentaban y diseñar un entrenamiento específico para cada uno de ellos. Este enfoque personalizado nos permitió superar las limitaciones iniciales y ofrecer descripciones que realmente capturasen la esencia de los elementos visuales."
              </Typography>
            </Box>
            
            {/* Conclusión del proceso */}
            <Box sx={{ 
              bgcolor: '#e8f5e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c8e6c9',
              mt: 3,
              display: 'flex',
              alignItems: 'center'
            }}>
              <DoneAllIcon sx={{ color: '#2e7d32', mr: 1, fontSize: 28 }} />
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                  Conclusión del Proceso de Descripción de Imágenes
                </Typography>
                <Typography variant="body2">
                  Con estas optimizaciones implementadas, logramos establecer un sistema robusto para la descripción precisa y significativa de imágenes en documentos históricos, completando así el ciclo de procesamiento que comenzó con la identificación de imágenes y culminó con su descripción efectiva.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default DescripcionProcesoOptimizacion; 