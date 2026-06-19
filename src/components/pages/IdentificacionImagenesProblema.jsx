/*
  - Descripción del problema principal
  - Métodos de identificación
  - Desafíos encontrados
*/

import React from 'react';
import { Typography, Box, Paper, Stack, Divider } from '@mui/material';
import ImageSearchIcon from '@mui/icons-material/ImageSearch';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import VisibilityIcon from '@mui/icons-material/Visibility';
import WaterIcon from '@mui/icons-material/Water';

const IdentificacionImagenesProblema = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Problemas en la Identificación de Imágenes
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Descripción del problema principal */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <ErrorOutlineIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Descripción del Problema Principal</Typography>
            <Typography variant="body1" paragraph>
              Uno de los principales objetivos de este proyecto fue la generación de información descriptiva basada en las imágenes, símbolos e ilustraciones presentes en las páginas de los libros. Sin embargo, no resultaba viable utilizar un prompt de descripción en todas las páginas indiscriminadamente, ya que esto consumiría recursos innecesarios y no sería eficiente.
            </Typography>
            <Typography variant="body1" paragraph>
              La solución planteada inicialmente fue desarrollar un sistema de clasificación que pudiera identificar qué páginas contenían imágenes y cuáles no, para posteriormente generar descripciones únicamente en aquellas páginas donde se detectaran elementos visuales relevantes.
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Métodos de identificación */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <ImageSearchIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Métodos de Identificación</Typography>
            <Typography variant="body1" paragraph>
              Se implementó un prompt especializado para analizar las páginas y determinar la presencia de imágenes, símbolos o ilustraciones. Este enfoque permitía:
            </Typography>
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              mb: 2 
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Clasificación binaria: identificar si una página contiene o no elementos visuales
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Procesamiento por lotes: analizar grandes volúmenes de páginas
              </Typography>
              <Typography variant="body1">
                • Optimización de recursos: dirigir el proceso de descripción solo a páginas relevantes
              </Typography>
            </Box>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Desafíos encontrados */}
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <VisibilityIcon sx={{ color: '#f39c12', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Desafíos Encontrados</Typography>
            <Typography variant="body1" paragraph>
              Las primeras pruebas del sistema de clasificación no fueron del todo satisfactorias, presentándose varios casos problemáticos:
            </Typography>
            
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <WaterIcon sx={{ color: '#3498db' }} />
              <Typography variant="subtitle1" fontWeight="bold">Falsos Positivos con Marcas de Agua</Typography>
            </Stack>
            <Typography variant="body1" paragraph>
              Páginas que solo contenían marcas de agua eran incorrectamente clasificadas como páginas con imágenes relevantes, lo que resultaba en descripciones innecesarias y recursos desperdiciados.
            </Typography>

            <Box sx={{ 
              bgcolor: '#fff8e1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 3
            }}>
              <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                "Durante las pruebas iniciales, aproximadamente un 18% de las páginas fueron clasificadas incorrectamente, principalmente debido a la presencia de marcas de agua, elementos decorativos menores o deterioro del papel que era interpretado como contenido visual relevante."
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              Esta problemática nos obligó a refinar nuestro sistema de clasificación para mejorar la precisión en la identificación de imágenes verdaderamente relevantes, implementando filtros adicionales y entrenamiento específico para distinguir entre elementos visuales significativos y artefactos como marcas de agua o manchas.
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default IdentificacionImagenesProblema;