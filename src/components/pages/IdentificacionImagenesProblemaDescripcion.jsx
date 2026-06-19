import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const IdentificacionImagenesProblemaDescripcion = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Descripción del Problema Principal en Identificación de Imágenes
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        position: 'relative'
      }}>
        {/* Indicador de fase */}
        <Chip 
          label="FASE 1: IDENTIFICACIÓN DEL PROBLEMA" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#3498db',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        {/* Descripción del problema principal */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <ErrorOutlineIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>El Desafío Principal</Typography>
            <Typography variant="body1" paragraph>
              El problema central que enfrentamos fue la necesidad de generar descripciones de imágenes, símbolos e ilustraciones presentes en las páginas de los libros. Sin embargo, resultaba ineficiente procesar todas las páginas indiscriminadamente, ya que no todas contenían elementos visuales.
            </Typography>
            
            <Typography variant="body1" paragraph>
              Era necesario desarrollar un sistema de clasificación que identificara específicamente qué páginas contenían imágenes relevantes, para optimizar recursos y enfocar el procesamiento solo donde fuera necesario.
            </Typography>
            
            <Typography variant="body1" paragraph>
              Tampoco se podian ignorar los otros aspectos críticos:
            </Typography>
            
            <ul>
              <li>
                <Typography>
                  <strong>Volumen:</strong> El acervo de BARPE incluye cientos de miles de páginas.
                </Typography>
              </li>
              <li>
                <Typography>
                  <strong>Diversidad:</strong> Libros con diferentes diseños, antigüedad y calidades de impresión.
                </Typography>
              </li>
              <li>
                <Typography>
                  <strong>Eficiencia:</strong> Generar descripciones consume significativamente más recursos computacionales.
                </Typography>
              </li>
            </ul>
            
            <Typography variant="body1">
              Necesitábamos un clasificador que detectara imágenes relevantes pero ignorara elementos decorativos menores, marcas de agua y otros elementos visuales no significativos.
            </Typography>
            
            {/* Indicador visual de continuación */}
            <Box sx={{ 
              width: '100%', 
              display: 'flex', 
              justifyContent: 'center', 
              mt: 3
            }}>
              <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center' 
              }}>
                <Typography variant="subtitle1" sx={{ fontStyle: 'italic', mb: 1 }}>
                  Continúa a la siguiente fase
                </Typography>
                <ArrowDownwardIcon sx={{ color: '#3498db', fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default IdentificacionImagenesProblemaDescripcion; 