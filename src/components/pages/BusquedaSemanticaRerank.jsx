import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';

const BusquedaSemanticaRerank = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Rerank: Mejorando los Resultados
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Sección Principal */}
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <FilterListIcon />
            <Box>
              <Typography variant="h6">¿Qué es Rerank?</Typography>
              <Typography>El arte de ordenar resultados de manera inteligente</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Explicación */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AutorenewIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Qué hace el Rerank?</Typography>
              <Typography>
                Imagina que tienes un montón de libros sobre tu mesa que podrían contener la información que buscas. 
                Rerank es como un bibliotecario experto que revisa cada libro detenidamente y los reordena, 
                poniendo los más relevantes al principio de la pila.
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Chip label="Reordena resultados" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
                <Chip label="Mejora precisión" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
              </Stack>
            </Box>
          </Stack>
        </Box>

        {/* Cómo Funciona */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PriorityHighIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Cómo Funciona?</Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                1. Primero, el sistema encuentra varios resultados relacionados con tu búsqueda<br/>
                2. Luego, Rerank analiza cada resultado más detalladamente<br/>
                3. Compara qué tan bien responde cada resultado a tu pregunta específica<br/>
                4. Reorganiza los resultados, poniendo los mejores primero
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Beneficios */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <EmojiObjectsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Beneficios</Typography>
              <Typography>
                • Resultados más precisos y relevantes<br/>
                • Ahorro de tiempo al encontrar la información correcta más rápido<br/>
                • Mejor comprensión del contexto de la búsqueda<br/>
                • Reducción de resultados irrelevantes
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Ejemplo Práctico */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <FormatListNumberedIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Un Ejemplo Simple</Typography>
              <Typography sx={{ mb: 2 }}>
                Imagina que buscas "técnicas de pintura de Leonardo da Vinci":
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                <strong>Antes del Rerank:</strong><br/>
                1. Biografía general de Da Vinci<br/>
                2. Técnicas de pintura renacentista<br/>
                3. La técnica del sfumato<br/>
                <br/>
                <strong>Después del Rerank:</strong><br/>
                1. La técnica del sfumato en las obras de Da Vinci<br/>
                2. Análisis detallado de las técnicas pictóricas de Leonardo<br/>
                3. Innovaciones técnicas en la pintura de Da Vinci
              </Typography>
              <Typography sx={{ mt: 2, fontStyle: 'italic', color: '#666' }}>
                "Es como tener un experto que no solo encuentra información, sino que la ordena según lo que realmente necesitas saber"
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default BusquedaSemanticaRerank; 