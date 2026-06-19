import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ListAltIcon from '@mui/icons-material/ListAlt';
import DataArrayIcon from '@mui/icons-material/DataArray';
import MemoryIcon from '@mui/icons-material/Memory';

const Embeddings = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Embeddings
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Pregunta Principal */}
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <HelpOutlineIcon />
            <Box>
              <Typography variant="h6">¿Qué son los Embeddings y cómo funcionan?</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Introducción */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <DataArrayIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Definición</Typography>
              <Typography>
                Los embeddings son representaciones numéricas de datos (como texto, imágenes o audio) 
                en forma de vectores multidimensionales. En el contexto de procesamiento de texto, 
                convierten palabras o frases en secuencias de números que capturan su significado semántico.
              </Typography>
              <Typography sx={{ mt: 2 }}>
                Cada embedding es un vector de números (por ejemplo, de 384 o 768 dimensiones) que 
                representa el significado de un texto de manera que textos similares tendrán 
                representaciones numéricas similares.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Funcionamiento */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <MemoryIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Cómo funcionan?</Typography>
              <Typography>
                Los embeddings se generan utilizando modelos de lenguaje pre-entrenados que han 
                aprendido las relaciones semánticas entre palabras y frases a partir de grandes 
                cantidades de texto.
              </Typography>
              <Box component="ul" sx={{ pl: 2, mt: 2 }}>
                <Typography component="li">Capturan relaciones semánticas entre palabras</Typography>
                <Typography component="li">Mantienen el contexto y significado del texto</Typography>
                <Typography component="li">Permiten comparaciones matemáticas de similitud</Typography>
                <Typography component="li">Facilitan búsquedas por significado, no solo por coincidencia exacta</Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Aplicación */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <ListAltIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Aplicación en la Biblioteca Digital</Typography>
              <Typography>
                En nuestra biblioteca digital, utilizamos embeddings para:
              </Typography>
              <Box component="ul" sx={{ pl: 2 }}>
                <Typography component="li">Convertir el contenido de los libros en vectores</Typography>
                <Typography component="li">Transformar las consultas de búsqueda en el mismo espacio vectorial</Typography>
                <Typography component="li">Calcular similitudes entre consultas y contenido</Typography>
                <Typography component="li">Encontrar los textos más relevantes semánticamente</Typography>
              </Box>
              <Typography sx={{ mt: 2 }}>
                Esta tecnología nos permite ofrecer resultados de búsqueda más precisos y 
                relevantes, mejorando significativamente la experiencia del usuario al 
                buscar información en nuestra biblioteca.
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Embeddings; 