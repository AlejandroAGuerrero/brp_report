import React from 'react';
import { Box, Typography } from '@mui/material';

function BusquedaSemantica() {
  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
        Reporte Ejecutivo: Búsqueda Semántica
      </Typography>

      <Typography variant="h6" component="h2" gutterBottom sx={{ 
        color: '#1a237e',
        fontWeight: 'bold',
        mb: 2 
      }}>
        1. ¿Por qué utilizar búsqueda semántica en la biblioteca digital?
      </Typography>

      <Box sx={{ 
        backgroundColor: '#f5f7ff', 
        p: 2, 
        borderLeft: '4px solid #1a237e',
        mb: 3 
      }}>
        <Typography paragraph>
          En la biblioteca digital, contamos con más de 100 libros cuyo texto ha sido limpiado y organizado. 
          Sin embargo, encontrar el libro adecuado de manera rápida y precisa a partir de una simple consulta 
          basada en palabras clave puede ser ineficiente.
        </Typography>
      </Box>

      <Box sx={{ ml: 3 }}>
        <Typography paragraph>
          La búsqueda semántica permite superar estas limitaciones al comprender el significado detrás de la 
          pregunta del usuario en lugar de limitarse a coincidencias exactas de palabras. Esto significa que, 
          incluso si un usuario no usa los términos exactos presentes en un libro, el sistema podrá identificar 
          los textos más relevantes basándose en el contexto y la relación entre palabras.
        </Typography>

        <Typography paragraph>
          Al utilizar modelos de aprendizaje automático para convertir tanto los libros como las consultas en 
          representaciones numéricas (embeddings), podemos comparar su similitud y recuperar los libros más 
          relevantes de manera eficiente. Esto optimiza la experiencia de búsqueda, proporcionando resultados 
          más precisos y reduciendo el tiempo de exploración manual.
        </Typography>

        <Typography paragraph>
          En resumen, la búsqueda semántica es esencial para mejorar la accesibilidad a la información en la 
          biblioteca digital, permitiendo encontrar libros con base en el significado de una consulta y no solo 
          en la coincidencia exacta de palabras.
        </Typography>
      </Box>
    </Box>
  );
}

export default BusquedaSemantica; 