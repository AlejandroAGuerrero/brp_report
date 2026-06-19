import React from 'react';
import { Typography, Box, Paper, Stack, Divider } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import DescriptionIcon from '@mui/icons-material/Description';
import BuildIcon from '@mui/icons-material/Build';
import ImageSearchIcon from '@mui/icons-material/ImageSearch';
import QuestionMarkIcon from '@mui/icons-material/QuestionMark';
import FilterNoneIcon from '@mui/icons-material/FilterNone';
import WaterDamageIcon from '@mui/icons-material/WaterDamage';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SplitscreenIcon from '@mui/icons-material/Splitscreen';

const DescripcionProblema = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Problemas en la Generación de Descripciones
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Utilización de procesos anteriores */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <ImageSearchIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Utilización de Procesos Anteriores</Typography>
            <Typography variant="body1" paragraph>
              Una vez lograda la correcta clasificación de páginas que contenían imágenes, el siguiente paso natural era generar descripciones detalladas de estos elementos visuales. Con un sistema que alcanzaba un 95% de eficiencia en la identificación de páginas con imágenes, estábamos preparados para avanzar al proceso de descripción.
            </Typography>
            <Typography variant="body1" paragraph>
              El flujo de trabajo diseñado consistía en tomar las páginas clasificadas como "con imagen" y enviarlas a un segundo proceso específicamente desarrollado para generar descripciones detalladas de los elementos visuales encontrados. Este enfoque secuencial parecía lógico y eficiente en teoría.
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Complicaciones encontradas */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <ErrorOutlineIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Complicaciones Encontradas</Typography>
            <Typography variant="body1" paragraph>
              Sin embargo, fue aquí donde surgió un problema significativo en nuestro flujo de trabajo. Aunque el sistema anterior identificaba correctamente la presencia de imágenes en las páginas, presentaba una limitación crucial: el proceso de identificación únicamente verificaba la presencia de imágenes, pero no proporcionaba información específica sobre ellas.
            </Typography>
            
            <Typography variant="body1" paragraph>
              Como consecuencia, nuestro prompt de generación de descripciones operaba "a ciegas", intentando describir elementos visuales sin información contextual suficiente. Esto resultó en los siguientes problemas principales:
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <FilterNoneIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
                <Box>
                  <Typography variant="body1" fontWeight="bold">Omisión de imágenes</Typography>
                  <Typography variant="body1">
                    Se refiere a cuando no se describen algunas imágenes en páginas que contienen más de 1.
                  </Typography>
                </Box>
              </Stack>
              
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <WaterDamageIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
                <Box>
                  <Typography variant="body1" fontWeight="bold">Marcas de agua</Typography>
                  <Typography variant="body1">
                    Se refiere a descripciones de las marcas de agua ya vistas en pruebas anteriores.
                  </Typography>
                </Box>
              </Stack>
              
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <AutoFixHighIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
                <Box>
                  <Typography variant="body1" fontWeight="bold">Descripciones innecesarias</Typography>
                  <Typography variant="body1">
                    Se refiere a aquellas descripciones de ilustraciones decorativas o de elementos que no aportan a la información.
                  </Typography>
                </Box>
              </Stack>
              
              <Stack direction="row" alignItems="flex-start" spacing={2}>
                <SplitscreenIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
                <Box>
                  <Typography variant="body1" fontWeight="bold">Divisiones innecesarias (baja prioridad)</Typography>
                  <Typography variant="body1">
                    Cuando 1 imagen se describe como si fueran 2.
                  </Typography>
                </Box>
              </Stack>
            </Box>
            
            <Box sx={{ 
              bgcolor: '#ffeaea', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #f5b7b1',
              mb: 3 
            }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                <QuestionMarkIcon sx={{ color: '#e74c3c' }} />
                <Typography variant="subtitle1" fontWeight="bold">Carencia de Información Específica</Typography>
              </Stack>
              <Typography variant="body1">
                Estos problemas se originaban porque nuestro sistema no proporcionaba:
              </Typography>
              <Typography variant="body1" sx={{ ml: 2, mt: 1 }}>
                • El tipo de imágenes presentes
              </Typography>
              <Typography variant="body1" sx={{ ml: 2 }}>
                • La cantidad de imágenes en la página
              </Typography>
              <Typography variant="body1" sx={{ ml: 2 }}>
                • La ubicación exacta de estas imágenes
              </Typography>
              <Typography variant="body1" sx={{ ml: 2 }}>
                • La relevancia de cada elemento visual
              </Typography>
            </Box>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Limitaciones técnicas */}
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <BuildIcon sx={{ color: '#f39c12', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Limitaciones Técnicas</Typography>
            <Typography variant="body1" paragraph>
              Esta situación puso de manifiesto las limitaciones técnicas de nuestro enfoque inicial. El sistema había sido diseñado como dos procesos separados: identificación y descripción, sin una capa intermedia de análisis que proporcionara metadatos más detallados sobre los elementos visuales.
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#fff8e1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 3
            }}>
              <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                "El desafío no estaba en la capacidad de identificar o describir, sino en la conexión entre ambos procesos. Necesitábamos un puente que transmitiera información contextual más rica entre las etapas de procesamiento."
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              Adicionalmente, el sistema enfrentaba limitaciones en cuanto a la capacidad de análisis visual profundo, como:
            </Typography>
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0'
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Dificultad para segmentar múltiples imágenes en una misma página
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Incapacidad para diferenciar entre elementos visuales principales y secundarios
              </Typography>
              <Typography variant="body1">
                • Recursos computacionales limitados para realizar análisis visual detallado en cada página
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default DescripcionProblema;
/*
  - Utilización de procesos anteriores
  - Complicaciones encontradas
  - Limitaciones técnicas
*/