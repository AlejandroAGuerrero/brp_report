import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import ListAltIcon from '@mui/icons-material/ListAlt';
import SummarizeIcon from '@mui/icons-material/Summarize';

const Antecedente = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Búsqueda Semántica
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
              <Typography variant="h6">¿Por qué utilizar búsqueda semántica en la biblioteca digital?</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Introducción */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SummarizeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Introducción</Typography>
              <Typography>
                La búsqueda semántica permite comprender el significado detrás de la pregunta del usuario 
                en lugar de limitarse a coincidencias exactas de palabras, optimizando la experiencia de 
                búsqueda en nuestra biblioteca digital de más de 1000 libros.
              </Typography>
              <Typography sx={{ mt: 2 }}>
                En la biblioteca digital, contamos con más de 1000 libros cuyo texto ha sido limpiado y 
                organizado. Sin embargo, encontrar el libro adecuado de manera rápida y precisa a partir 
                de una simple consulta basada en palabras clave puede ser ineficiente.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Beneficios */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <ListAltIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Beneficios</Typography>
              <Typography>
                Al utilizar modelos de aprendizaje automático para convertir tanto los libros como las 
                consultas en representaciones numéricas (embeddings), podemos:
              </Typography>
              <Box component="ul" sx={{ pl: 2 }}>
                <Typography component="li">Comparar similitud entre consultas y contenido</Typography>
                <Typography component="li">Recuperar los libros más relevantes de manera eficiente</Typography>
                <Typography component="li">Optimizar la experiencia de búsqueda</Typography>
                <Typography component="li">Proporcionar resultados más precisos</Typography>
                <Typography component="li">Reducir el tiempo de exploración manual</Typography>
              </Box>
              <Typography sx={{ mt: 2 }}>
                En resumen, la búsqueda semántica es esencial para mejorar la accesibilidad a la 
                información en la biblioteca digital, permitiendo encontrar libros con base en el 
                significado de una consulta y no solo en la coincidencia exacta de palabras.
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Antecedente; 