import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const IdentificacionImagenesProblemaDesafios = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Desafíos en la Identificación de Imágenes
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
          label="FASE 3: OBSTÁCULOS IDENTIFICADOS" 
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
          <VisibilityIcon sx={{ color: '#f39c12', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Obstáculos en la Implementación</Typography>
            <Typography variant="body1" paragraph>
              Durante la implementación del sistema de clasificación mencionado anteriormente, identificamos varios desafíos que requerían soluciones más sofisticadas:
            </Typography>

            <Box sx={{ 
              bgcolor: '#fff8e1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 3
            }}>
              <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                "Aproximadamente un 18% de las páginas fueron clasificadas incorrectamente durante las pruebas iniciales, lo que nos obligó a refinar el sistema."
              </Typography>
            </Box>
            
            <ul>
              <li>
                <Typography paragraph>
                  <strong>Falsos positivos con marcas de agua:</strong> Páginas que solo contenían marcas de agua eran clasificadas como páginas con imágenes relevantes.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Elementos decorativos confundidos:</strong> Ornamentos tipográficos, filetes y viñetas en libros antiguos clasificados incorrectamente.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Deterioro del papel:</strong> Manchas, amarilleamiento o defectos interpretados como elementos visuales.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Inconsistencia en la digitalización:</strong> Variaciones en la calidad de escaneado que afectaban la precisión del análisis.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Textos ilustrados:</strong> Letras capitulares decoradas y elementos híbridos texto-imagen que generaban confusión.
                </Typography>
              </li>
            </ul>

            <Typography variant="body1">
              El reto principal era encontrar un equilibrio: ser lo suficientemente sensible para detectar imágenes relevantes, pero también específico para evitar falsos positivos que consumirían recursos innecesariamente.
            </Typography>

            {/* Indicador visual de transición */}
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
                  Transición a Soluciones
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

export default IdentificacionImagenesProblemaDesafios; 