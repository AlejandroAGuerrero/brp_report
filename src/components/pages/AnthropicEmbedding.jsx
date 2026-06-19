import React from 'react';
import { Typography, Box, Paper, Stack, Divider } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CodeIcon from '@mui/icons-material/Code';
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const AnthropicEmbedding = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Anthropic y Embeddings: Limitaciones Actuales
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
            <SmartToyIcon />
            <Box>
              <Typography variant="h6">Anthropic y Embeddings</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Descripción de Anthropic */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SmartToyIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Qué es Anthropic?</Typography>
              <Typography>
                Anthropic es una empresa de IA fundada en 2021 que ha desarrollado modelos de lenguaje como Claude, diseñados para ser útiles, inofensivos y honestos. Claude es conocido por su capacidad para mantener conversaciones naturales, procesar grandes cantidades de texto y seguir instrucciones complejas.
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Divider />

        {/* Limitaciones con Embeddings */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <ErrorOutlineIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Limitaciones con Embeddings</Typography>
              <Typography sx={{ mb: 2 }}>
                Actualmente, Anthropic (la compañía detrás de modelos como Claude) no ofrece una API o servicio específico para generar embeddings de texto, al menos no de manera pública o documentada. A diferencia de OpenAI, que tiene endpoints específicos para generar embeddings (como text-embedding-ada-002), Anthropic se ha centrado más en modelos de lenguaje generales como Claude, que están diseñados para tareas de comprensión y generación de texto.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Nuestros Intentos */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CodeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Nuestros Intentos</Typography>
              <Typography sx={{ mb: 2 }}>
                Se realizaron varios intentos para generar embeddings utilizando los modelos disponibles de Anthropic, incluyendo Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus y Claude 3-embed, pero sin éxito. Al intentar utilizar la API para esta funcionalidad, recibimos el siguiente error:
              </Typography>
              <Box sx={{ 
                bgcolor: '#ffe8e8', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #ffb8b8',
                mb: 2 
              }}>
                <Typography variant="body2" sx={{ fontFamily: 'monospace', color: '#d32f2f' }}>
                  "La API no devolvió embeddings. Es posible que esta funcionalidad no esté disponible"
                </Typography>
              </Box>
              <Typography>
                Este error confirma que, en el momento actual, Anthropic no proporciona una funcionalidad específica para la generación de embeddings a través de su API pública.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Alternativas */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AlternateEmailIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Alternativas para Embeddings</Typography>
              <Typography sx={{ mb: 2 }}>
                Si necesitas generar embeddings para tu proyecto, estas son algunas alternativas disponibles:
              </Typography>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• OpenAI:</strong> Con su API de embeddings (text-embedding-ada-002 o text-embedding-3-small/large).
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Cohere:</strong> Ofrece embeddings de alta calidad optimizados para búsqueda semántica.
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Hugging Face:</strong> Con modelos preentrenados como Sentence Transformers.
                </Typography>
                <Typography variant="body1">
                  <strong>• Google Cloud o AWS:</strong> Con servicios de IA que incluyen generación de embeddings.
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Nota Importante */}
        <Box sx={{ p: 3, bgcolor: '#fff8e1' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <WarningAmberIcon sx={{ color: '#ff9800' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Nota Importante</Typography>
              <Typography>
                Es importante destacar que el panorama de la IA evoluciona rápidamente. Aunque actualmente Anthropic no ofrece un servicio específico de embeddings, esto podría cambiar en el futuro. Recomendamos verificar la documentación oficial de Anthropic periódicamente para estar al tanto de nuevas funcionalidades que puedan ser incorporadas a su API.
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default AnthropicEmbedding; 