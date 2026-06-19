import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import BubbleChartIcon from '@mui/icons-material/BubbleChart';
import CodeIcon from '@mui/icons-material/Code';
import SearchIcon from '@mui/icons-material/Search';
import NetworkCheckIcon from '@mui/icons-material/NetworkCheck';
import VisibilityIcon from '@mui/icons-material/Visibility';

const ZepGraphiti = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        ZepGraphiti: Visualización de Knowledge Graphs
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
            <BubbleChartIcon />
            <Box>
              <Typography variant="h6">¿Qué es ZepGraphiti?</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Descripción de ZepGraphiti */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <VisibilityIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography>
                ZepGraphiti es una herramienta poderosa que transforma datos complejos en visualizaciones interactivas de Knowledge Graphs. Es como un mapa interactivo que revela las conexiones ocultas entre diferentes piezas de información, permitiéndonos explorar y entender mejor las relaciones entre nuestros datos.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Integración con Cohere y Python */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CodeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Cómo funciona con Cohere y Python?</Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle1" sx={{ mb: 1, color: '#4070F4' }}>
                  1. Preparación de Datos:
                </Typography>
                <Typography variant="body1" sx={{ mb: 2, pl: 2 }}>
                  • Los documentos se dividen en fragmentos manejables<br/>
                  • Cohere convierte el texto en vectores (embeddings)<br/>
                  • Se crean conexiones entre documentos similares
                </Typography>

                <Typography variant="subtitle1" sx={{ mb: 1, color: '#4070F4' }}>
                  2. Proceso de Búsqueda:
                </Typography>
                <Typography variant="body1" sx={{ pl: 2 }}>
                  • El usuario hace una pregunta<br/>
                  • Cohere la convierte en un vector<br/>
                  • Se encuentran los documentos más relevantes<br/>
                  • ZepGraphiti muestra las conexiones visualmente
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Características Principales */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <NetworkCheckIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Características Principales</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Visualización interactiva de relaciones entre documentos
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Exploración dinámica de conexiones semánticas
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Filtrado y agrupación de datos en tiempo real
              </Typography>
              <Typography variant="body1">
                • Integración perfecta con el pipeline de procesamiento de datos
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Beneficios y Aplicaciones */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SearchIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Beneficios y Aplicaciones</Typography>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  "ZepGraphiti es como un microscopio para tus datos: te permite ver conexiones que normalmente serían invisibles al ojo humano"
                </Typography>
              </Box>
              <Box sx={{ 
                bgcolor: '#e3f2fd', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #90caf9' 
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ Descubrimiento de patrones en grandes conjuntos de datos
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ Análisis de relaciones entre diferentes documentos
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ Identificación de clusters temáticos
                </Typography>
                <Typography variant="body2">
                  ✨ Exploración intuitiva de la base de conocimiento
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default ZepGraphiti; 