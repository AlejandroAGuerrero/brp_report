/*
  - Flujo de trabajo desarrollado
  - Métodos de extracción de características
  - Optimización de descripciones
*/

import React from 'react';
import { Typography, Box, Paper, Stack, Divider, Link } from '@mui/material';
import WorkHistoryIcon from '@mui/icons-material/WorkHistory';
import BuildIcon from '@mui/icons-material/Build';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import TableChartIcon from '@mui/icons-material/TableChart';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WaterDamageIcon from '@mui/icons-material/WaterDamage';
import FilterNoneIcon from '@mui/icons-material/FilterNone';
import SplitscreenIcon from '@mui/icons-material/Splitscreen';

const DescripcionProceso = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Proceso de Mejora en la Generación de Descripciones
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Flujo de trabajo desarrollado */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <WorkHistoryIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Flujo de Trabajo Desarrollado</Typography>
            <Typography variant="body1" paragraph>
              Tras identificar las limitaciones en la generación de descripciones de imágenes, se implementó un nuevo enfoque metodológico para mejorar la efectividad de los resultados. El equipo desarrolló un proceso de entrenamiento especializado con ejemplos proporcionales a los conflictos detectados en las pruebas anteriores.
            </Typography>
            <Typography variant="body1" paragraph>
              Este entrenamiento se centró en la corrección de problemas específicos que afectaban la calidad de las descripciones generadas, permitiendo una mejor comprensión del contenido visual en las páginas de los libros procesados.
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Métodos de extracción de características */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <BuildIcon sx={{ color: '#8e44ad', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Métodos de Extracción de Características</Typography>
            <Typography variant="body1" paragraph>
              Se identificaron cuatro problemas principales que el entrenamiento buscaba corregir:
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <ErrorOutlineIcon sx={{ color: '#e74c3c' }} />
                <Typography variant="subtitle1" fontWeight="bold">Problemas Identificados</Typography>
              </Stack>
              
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <FilterNoneIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
                <Box>
                  <Typography variant="body1" fontWeight="bold">Omisión de imágenes</Typography>
                  <Typography variant="body1">
                    Cuando no se describían algunas imágenes en páginas que contenían más de una, dejando información visual importante sin procesar.
                  </Typography>
                </Box>
              </Stack>
              
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <WaterDamageIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
                <Box>
                  <Typography variant="body1" fontWeight="bold">Marcas de agua</Typography>
                  <Typography variant="body1">
                    Descripciones erróneas de marcas de agua, ya identificadas como problemáticas en las pruebas de clasificación de imágenes.
                  </Typography>
                </Box>
              </Stack>
              
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <AutoFixHighIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
                <Box>
                  <Typography variant="body1" fontWeight="bold">Descripciones innecesarias</Typography>
                  <Typography variant="body1">
                    Aquellas descripciones de ilustraciones meramente decorativas o elementos que no aportaban información relevante al contenido.
                  </Typography>
                </Box>
              </Stack>
              
              <Stack direction="row" alignItems="flex-start" spacing={2}>
                <SplitscreenIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
                <Box>
                  <Typography variant="body1" fontWeight="bold">Divisiones innecesarias (baja prioridad)</Typography>
                  <Typography variant="body1">
                    Casos donde una sola imagen era descrita como si fueran dos diferentes, fragmentando la interpretación del contenido visual.
                  </Typography>
                </Box>
              </Stack>
            </Box>
            
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <TableChartIcon sx={{ color: '#27ae60' }} />
              <Typography variant="subtitle1" fontWeight="bold">Conjunto de Datos de Entrenamiento</Typography>
            </Stack>
            <Typography variant="body1" paragraph>
              Para abordar estos problemas, se creó un conjunto de entrenamiento especializado con ejemplos proporcionales a los conflictos identificados. Este conjunto incluía:
            </Typography>
            <Box sx={{ 
              bgcolor: '#f1f8e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c5e1a5',
              mb: 2
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Páginas con múltiples imágenes para corregir la omisión
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Páginas con marcas de agua para entrenar su correcta ignorancia
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Ejemplos que distinguían entre elementos decorativos y visuales significativos
              </Typography>
              <Typography variant="body1">
                • Casos de imágenes complejas que podrían malinterpretarse como múltiples
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph>
              La tabla completa de entrenamiento utilizada puede consultarse en: 
              <Link 
                href="https://docs.google.com/spreadsheets/d/1cvka19xuHGBhbY08pNafXsFtXsd1O7zv9_w8g7PTwxQ/edit?gid=0#gid=0" 
                target="_blank"
                rel="noopener noreferrer"
                sx={{ ml: 1 }}
              >
                Ver tabla de entrenamiento
              </Link>
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Optimización de descripciones */}
        <Stack direction="row" alignItems="flex-start" spacing={2}>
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
              border: '1px solid #ffe082'
            }}>
              <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                "La clave para mejorar las descripciones no estaba solo en la tecnología utilizada, sino en comprender profundamente los tipos de errores que se presentaban y diseñar un entrenamiento específico para cada uno de ellos. Este enfoque personalizado nos permitió superar las limitaciones iniciales y ofrecer descripciones que realmente capturasen la esencia de los elementos visuales."
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default DescripcionProceso;