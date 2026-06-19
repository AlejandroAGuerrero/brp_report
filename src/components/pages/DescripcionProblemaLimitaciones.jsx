import React from 'react';
import { Typography, Box, Paper, Stack, Divider, Chip } from '@mui/material';
import BlockIcon from '@mui/icons-material/Block';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const DescripcionProblemaLimitaciones = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Limitaciones en Descripción de Imágenes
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
          label="FASE 3: LIMITACIONES TÉCNICAS" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#f39c12',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <BlockIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Limitaciones de la IA</Typography>
            <Typography variant="body1" paragraph>
              Durante nuestras pruebas, identificamos que los modelos de inteligencia artificial presentan limitaciones importantes al describir obras de arte e ilustraciones históricas:
            </Typography>
            
            <ul>
              <li>
                <Typography paragraph>
                  <strong>Interpretación errónea:</strong> En ocasiones, la IA interpreta incorrectamente elementos simbólicos o estilísticos propios de épocas históricas específicas.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Inconsistencia en descripciones:</strong> Ante imágenes similares, puede generar descripciones con diferentes niveles de detalle o enfoque.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Dificultad con características específicas:</strong> Elementos propios de libros antiguos como grabados, ilustraciones técnicas o decoraciones estilizadas son particularmente desafiantes.
                </Typography>
              </li>
            </ul>
            
            <Box sx={{ 
              p: 3, 
              bgcolor: '#fff8e1', 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 3
            }}>
              <Typography variant="body1" paragraph>
                Estas limitaciones nos llevaron a reconocer que la inteligencia artificial, aunque poderosa, no es perfecta para la tarea de describir elementos visuales históricos con la precisión y contextualización que requieren los documentos académicos.
              </Typography>
              
              <Typography variant="body1">
                Como resultado, decidimos explorar un enfoque de entrenamiento diferente que pudiera compensar estas deficiencias y aportar mayor valor para los usuarios finales.
              </Typography>
            </Box>
          </Box>
        </Stack>
        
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
              Tras identificar estas limitaciones, comenzamos a desarrollar un enfoque alternativo
            </Typography>
            <ArrowDownwardIcon sx={{ color: '#f39c12', fontSize: 30 }} />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default DescripcionProblemaLimitaciones; 