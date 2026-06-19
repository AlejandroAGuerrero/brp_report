/*
  - Criterios de evaluación
  - Desafíos de precisión
  - Métricas utilizadas
*/

import React from 'react';
import { Typography, Box, Paper, Stack, Divider } from '@mui/material';
import GradingIcon from '@mui/icons-material/Grading';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ArtTrackIcon from '@mui/icons-material/ArtTrack';
import VisibilityIcon from '@mui/icons-material/Visibility';

const CalidadDescripcionesProblema = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Problemas en la Calidad de Descripciones
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Criterios de evaluación */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <GradingIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Criterios de Evaluación</Typography>
            <Typography variant="body1" paragraph>
              Una vez superados los desafíos iniciales para identificar correctamente las imágenes y generar descripciones para ellas, surgió un nuevo nivel de complejidad relacionado con la calidad de dichas descripciones. El problema principal era garantizar que la descripción generada fuera completamente fiel a lo que se veía en la imagen.
            </Typography>
            <Typography variant="body1" paragraph>
              El criterio fundamental de evaluación se centraba en la fidelidad representativa: ¿capturaba la descripción todos los elementos relevantes de la imagen? Por ejemplo, si la ilustración correspondía a una pintura de un artista reconocido, la descripción debería incluir no solo los elementos visuales, sino también datos contextuales significativos como el nombre del pintor o el estilo artístico.
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Desafíos de precisión */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <ErrorOutlineIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Desafíos de Precisión</Typography>
            <Typography variant="body1" paragraph>
              Los modelos de generación de descripciones enfrentaban diversos desafíos al intentar capturar con precisión el contenido visual:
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
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Métricas utilizadas */}
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <AssessmentIcon sx={{ color: '#f39c12', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Métricas Utilizadas</Typography>
            <Typography variant="body1" paragraph>
              Para evaluar la calidad de las descripciones generadas, se establecieron varias métricas que permitían medir diferentes aspectos de su precisión y utilidad:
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

            <Typography variant="body1">
              Estas métricas se aplicaban mediante evaluación manual y comparativa, enfrentando el desafío fundamental: lograr que las descripciones generadas proporcionaran una representación fiel y significativa del contenido visual, complementando así la experiencia del usuario con información relevante que pudiera no ser inmediatamente evidente.
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default CalidadDescripcionesProblema;