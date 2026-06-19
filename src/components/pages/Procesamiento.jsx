import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import SettingsIcon from '@mui/icons-material/Settings';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import TokenIcon from '@mui/icons-material/Token';

const Procesamiento = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Procesamiento de Datos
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
            <StorageIcon />
            <Box>
              <Typography variant="h6">Gestión de Datos</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Proceso */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SettingsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Proceso de Datos</Typography>
              <Typography>
                El preprocesamiento de datos es una etapa clave antes de generar embeddings y realizar búsquedas semánticas. Su objetivo es limpiar y transformar el texto para que el modelo pueda entender mejor su estructura y significado.
              </Typography>
              <Typography sx={{ mt: 2 }}>
                Cuando los datos no se procesan adecuadamente, pueden contener ruido (caracteres innecesarios, palabras irrelevantes, formatos inconsistentes), lo que afecta la calidad de la búsqueda.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Tokenización - Nueva sección */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <TokenIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Tokenización</Typography>
              <Typography>
                Es el proceso de dividir un texto en unidades más pequeñas llamadas tokens, que pueden ser palabras, frases o incluso caracteres individuales.
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, fontWeight: 600 }}>
                ¿Por qué es importante el preprocesamiento de datos?
              </Typography>
              <Typography>
                El preprocesamiento de datos es una etapa clave antes de generar embeddings y realizar búsquedas semánticas. Su objetivo es limpiar y transformar el texto para que el modelo pueda entender mejor su estructura y significado.
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, fontWeight: 600 }}>
                Ejemplo:
              </Typography>
              <Typography>
                "El perro es un animal de compañía" - ["el", "perro", "es", "un", "animal", "de", "compañía"]
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Resumen */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <TokenIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="body1" sx={{ mt: 2, fontWeight: 600 }}>
                Resumen
              </Typography>
              <Typography>
                El preprocesamiento de datos mejora la calidad de la búsqueda al hacer que los textos sean más consistentes y relevantes antes de convertirlos en embeddings.
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, fontWeight: 600 }}>
              Flujo de transformación:
              </Typography>
              <Typography>
              📜 Texto crudo → 🧹 Limpieza → 🔍 Tokenización → 🔍 Embeddings → 🔍
              </Typography>
              <Typography>
              🗑️ Eliminación de ruido → 🧠 Representación en embeddings
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Procesamiento;