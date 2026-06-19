/*
  - Metodología de mejora
  - Validación de resultados
  - Iteraciones realizadas
*/

import React from 'react';
import { Typography, Box, Paper, Stack, Divider, Link } from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import VerifiedIcon from '@mui/icons-material/Verified';
import LoopIcon from '@mui/icons-material/Loop';
import TitleIcon from '@mui/icons-material/Title';
import DescriptionIcon from '@mui/icons-material/Description';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import TableChartIcon from '@mui/icons-material/TableChart';

const CalidadDescripcionesProceso = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Proceso de Mejora de la Calidad de Descripciones
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Metodología de mejora */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <AutoFixHighIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Metodología de Mejora</Typography>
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
              mb: 2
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
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Validación de resultados */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <VerifiedIcon sx={{ color: '#8e44ad', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Validación de Resultados</Typography>
            <Typography variant="body1" paragraph>
              El proceso de validación se centró en comparar las descripciones generadas con el contenido real de las imágenes, aplicando los criterios de calidad previamente establecidos:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              mb: 3 
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Fidelidad visual:</strong> ¿Describe con precisión lo que se ve en la imagen?
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Estructura adecuada:</strong> ¿Sigue el formato título-descripción establecido?
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>• Información contextual:</strong> ¿Incluye datos relevantes como autor o estilo cuando corresponde?
              </Typography>
              <Typography variant="body1">
                <strong>• Valor informativo:</strong> ¿Proporciona información significativa que enriquece la comprensión de la imagen?
              </Typography>
            </Box>
            
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <TableChartIcon sx={{ color: '#27ae60' }} />
              <Typography variant="subtitle1" fontWeight="bold">Conjunto de Datos para Validación</Typography>
            </Stack>
            <Typography variant="body1" paragraph>
              Para la validación se utilizó el conjunto de entrenamiento con ejemplos variados que cubrían distintos escenarios, como se puede observar en la tabla compartida:
            </Typography>
            <Typography variant="body1" paragraph>
              <Link 
                href="https://docs.google.com/spreadsheets/d/1cvka19xuHGBhbY08pNafXsFtXsd1O7zv9_w8g7PTwxQ/edit?gid=0#gid=0" 
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver tabla de entrenamiento
              </Link>
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Iteraciones realizadas */}
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <LoopIcon sx={{ color: '#16a085', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Iteraciones Realizadas</Typography>
            <Typography variant="body1" paragraph>
              El proceso de mejora se desarrolló a través de múltiples ciclos iterativos:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#fff8e1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 3
            }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <FormatListBulletedIcon sx={{ color: '#f39c12' }} />
                <Typography variant="subtitle1" fontWeight="bold">Ciclo de Refinamiento</Typography>
              </Stack>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>1. Prueba inicial:</strong> Aplicación del prompt a un conjunto de imágenes diversas.
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>2. Análisis de resultados:</strong> Identificación de fortalezas y debilidades en las descripciones.
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>3. Ajuste del entrenamiento:</strong> Modificación del prompt para abordar las deficiencias detectadas.
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>4. Validación:</strong> Prueba del prompt ajustado en el mismo conjunto de imágenes.
              </Typography>
              <Typography variant="body1">
                <strong>5. Iteración:</strong> Repetición del proceso hasta alcanzar un nivel satisfactorio de calidad descriptiva.
              </Typography>
            </Box>

            <Typography variant="body1">
              Este proceso iterativo permitió refinar continuamente tanto la estructura como el contenido de las descripciones, logrando un equilibrio entre precisión descriptiva, relevancia contextual y valor informativo. El resultado fue un sistema capaz de generar descripciones que no solo identificaban correctamente el contenido visual de las imágenes, sino que también proporcionaban un contexto significativo y una interpretación valiosa de los elementos artísticos presentes.
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default CalidadDescripcionesProceso;