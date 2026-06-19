import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import HistoryIcon from '@mui/icons-material/History';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SearchIcon from '@mui/icons-material/Search';

const Porqueopenai = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        ¿Por qué OpenAI?
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>

        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box>
              <Typography variant="h6">¿Porque utilizar OpenAI?</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Antes de OpenAI */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <HistoryIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Antes de OpenAI</Typography>
              <Typography paragraph>
                Al inicio del proyecto se evaluaron diferentes alternativas para la extracción del contenido de los libros. Inicialmente se consideró el <strong>OCR</strong> mediante <strong>Tesseract</strong>, herramienta utilizada en BARPE. Sin embargo, el texto reconocido presentaba numerosos caracteres irreconocibles, fragmentos incompletos y resultaba prácticamente ilegible, denominándose "texto sucio", lo que llevó a buscar un proceso de limpieza más efectivo.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Limpieza de texto */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AutoFixHighIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Limpieza de texto</Typography>
              <Typography paragraph>
                Durante la investigación se exploró la posibilidad de regenerar el OCR utilizando <strong>Abby OCR</strong>, que ofrecía resultados prometedores con un solo comando. Sin embargo, sus elevados costos llevaron a descartar esta opción.
              </Typography>
              <Typography paragraph>
                La siguiente estrategia fue implementar OpenAI como corrector de los textos del OCR de Tesseract, pero las pruebas llevaron a una solución más eficiente: utilizarlo como asistente de transcripción directa. Las pruebas iniciales con diferentes modelos alcanzaron una precisión del 80-85%.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Identificación y descripción */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SearchIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Identificación y descripción</Typography>
              <Typography paragraph>
                Las imágenes, ilustraciones y pinturas son elementos fundamentales en una biblioteca de Arte. Para abordar este aspecto, se implementó un modelo de OpenAI para la descripción de imágenes. El proceso presentó desafíos iniciales, ya que el modelo generaba descripciones de páginas completas sin discriminar la presencia real de ilustraciones.
              </Typography>
              <Typography paragraph>
                Se implementó una solución dual: un modelo para identificar páginas con imágenes y otro para realizar las descripciones. A pesar de que persistían algunos errores y las transcripciones no alcanzaban el 95% deseado, estos desafíos llevaron a una conclusión importante: la necesidad de implementar entrenamiento especializado.
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Porqueopenai;
