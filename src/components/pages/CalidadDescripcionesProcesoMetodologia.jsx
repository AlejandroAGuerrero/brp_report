import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import TitleIcon from '@mui/icons-material/Title';
import DescriptionIcon from '@mui/icons-material/Description';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const CalidadDescripcionesProcesoMetodologia = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Metodología de Mejora de Calidad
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
          label="FASE 4: METODOLOGÍA DE MEJORA" 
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
          <AutoFixHighIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Implementación de Metodología Estructurada</Typography>
            <Typography variant="body1" paragraph>
              Para atender la problemática de calidad en las descripciones, aprovechamos el mismo proceso de entrenamiento mencionado anteriormente para la identificación de imágenes. Este enfoque no solo buscaba combatir los problemas ya identificados, sino también establecer una estructura clara y consistente en las respuestas generadas.
            </Typography>
            <Typography variant="body1" paragraph>
              Un elemento fundamental de la metodología fue la implementación de una estructura estandarizada para todas las descripciones, comenzando siempre con un título claramente definido, que podía ser:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#e8f4fd', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #bbdefb',
              mb: 3 
            }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <TitleIcon sx={{ color: '#2196f3' }} />
                <Typography variant="subtitle1" fontWeight="bold">Estructura del Título</Typography>
              </Stack>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • El título original que acompaña a la ilustración en el libro
              </Typography>
              <Typography variant="body1">
                • Un título representativo generado específicamente para la imagen o ilustración cuando esta carecía de uno original
              </Typography>
            </Box>
            
            <Box sx={{ 
              bgcolor: '#f1f8e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c5e1a5',
              mb: 3
            }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <DescriptionIcon sx={{ color: '#4caf50' }} />
                <Typography variant="subtitle1" fontWeight="bold">Estructura de la Descripción</Typography>
              </Stack>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Identificación del tipo de elemento:</strong> Si es una pintura, fotografía, ilustración, grabado, etc.
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Descripción del contenido principal:</strong> Personas, objetos, escenas o paisajes presentes en la imagen.
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Elementos técnicos y estilísticos:</strong> Técnicas artísticas empleadas, estilo visual, uso del color o sombreado.
              </Typography>
              <Typography variant="body1">
                <strong>• Contexto relevante:</strong> Información sobre el autor, época o significado cultural/histórico cuando fuera evidente o importante.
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
                <ArrowDownwardIcon sx={{ color: '#3498db', fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default CalidadDescripcionesProcesoMetodologia; 