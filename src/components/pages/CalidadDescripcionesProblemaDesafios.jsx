import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import ArtTrackIcon from '@mui/icons-material/ArtTrack';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const CalidadDescripcionesProblemaDesafios = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Desafíos de Precisión en Descripciones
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
          label="FASE 2: DESAFÍOS DE PRECISIÓN" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#e74c3c',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <ErrorOutlineIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Identificación de Desafíos Específicos</Typography>
            <Typography variant="body1" paragraph>
              Con los criterios de evaluación establecidos, identificamos los modelos de generación de descripciones que enfrentaban diversos desafíos al intentar capturar con precisión el contenido visual:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              mb: 3 
            }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <ArtTrackIcon sx={{ color: '#e74c3c' }} />
                <Typography variant="subtitle1" fontWeight="bold">Casos de obras artísticas</Typography>
              </Stack>
              <Typography variant="body1" paragraph>
                Cuando la imagen correspondía a una obra de arte reconocible, el sistema debía ser capaz de:
              </Typography>
              <Typography variant="body1" sx={{ ml: 2, mb: 1 }}>
                • Identificar al autor de la obra, si era evidente o conocido
              </Typography>
              <Typography variant="body1" sx={{ ml: 2, mb: 1 }}>
                • Describir el estilo artístico (impresionismo, cubismo, etc.)
              </Typography>
              <Typography variant="body1" sx={{ ml: 2 }}>
                • Contextualizar la obra en su período histórico
              </Typography>
            </Box>
            
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0'
            }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <VisibilityIcon sx={{ color: '#e74c3c' }} />
                <Typography variant="subtitle1" fontWeight="bold">Equilibrio descriptivo</Typography>
              </Stack>
              <Typography variant="body1" paragraph>
                Para cualquier tipo de imagen, el sistema necesitaba lograr un equilibrio entre:
              </Typography>
              <Typography variant="body1" sx={{ ml: 2, mb: 1 }}>
                • Describir con precisión los elementos visuales principales (personas, objetos, escenas)
              </Typography>
              <Typography variant="body1" sx={{ ml: 2, mb: 1 }}>
                • Capturar detalles significativos (vestimenta, expresiones, símbolos)
              </Typography>
              <Typography variant="body1" sx={{ ml: 2 }}>
                • Proporcionar contexto sin sobreinterpretar o añadir información no presente
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph sx={{ mt: 3 }}>
              Estos desafíos técnicos se vieron amplificados por la diversidad del material procesado:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#fff8e1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 3
            }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Complejidad del Material
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Diversidad temporal:</strong> Imágenes de diferentes épocas, desde grabados antiguos hasta fotografías modernas
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Variedad técnica:</strong> Múltiples técnicas artísticas y medios (óleo, grabado, acuarela, fotografía)
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Calidad variable:</strong> Diferentes niveles de preservación y digitalización de las imágenes
              </Typography>
              <Typography variant="body1">
                • <strong>Contexto cultural:</strong> Referencias históricas y culturales específicas que requieren conocimiento especializado
              </Typography>
            </Box>

            <Typography variant="body1">
              La superación de estos desafíos requirió un enfoque multidisciplinario que combinaba tecnologías de procesamiento de imágenes con conocimiento experto en arte e historia, implementado a través de un proceso iterativo de entrenamiento y refinamiento.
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
                  Continúa a la siguiente fase
                </Typography>
                <ArrowDownwardIcon sx={{ color: '#e74c3c', fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default CalidadDescripcionesProblemaDesafios; 