import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';

const BusquedaSemanticaFuncionamiento = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        ¿Cómo Funciona la Búsqueda Semántica?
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
            <SearchIcon />
            <Box>
              <Typography variant="h6">Búsqueda Inteligente en la Biblioteca Digital</Typography>
            </Box>
          </Stack>
        </Box>

        {/* ¿Qué es? */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PsychologyIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Qué es la Búsqueda Semántica?</Typography>
              <Typography>
                Es como tener un bibliotecario virtual muy inteligente que entiende lo que quieres encontrar, 
                incluso si no usas las palabras exactas que aparecen en los libros. En lugar de buscar solo 
                palabras específicas, entiende el significado detrás de tu pregunta.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Cómo Funciona */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CompareArrowsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Cómo Funciona?</Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                1. Cuando escribes tu búsqueda, el sistema la convierte en una "huella digital" especial<br/>
                2. Cada parte de nuestros libros ya tiene su propia "huella digital" guardada<br/>
                3. El sistema compara tu búsqueda con estas huellas y encuentra las más parecidas<br/>
                4. Te muestra los resultados más relevantes, incluso si usaste palabras diferentes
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
                • Encuentra información relacionada aunque uses sinónimos<br/>
                • Entiende el contexto de tu búsqueda<br/>
                • Ahorra tiempo al mostrar resultados más precisos<br/>
                • Descubre conexiones entre diferentes textos
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Ejemplo Práctico */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AutoStoriesIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Ejemplo Práctico</Typography>
              <Typography sx={{ mb: 2 }}>
                Si buscas "pinturas del renacimiento italiano", el sistema encontrará información relevante incluso 
                en textos que mencionen "arte del quattrocento" o "obras de Miguel Ángel", porque entiende que 
                están relacionados.
              </Typography>
              <Typography variant="body1" sx={{ fontStyle: 'italic', color: '#666' }}>
                "Es como tener una conversación con alguien que ha leído todos los libros y entiende 
                exactamente lo que estás buscando."
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default BusquedaSemanticaFuncionamiento; 