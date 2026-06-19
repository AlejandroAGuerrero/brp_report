/*
  - Cohere
  - Anthropic
  - Otras tecnologías evaluadas
*/

import React, { useContext } from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import CodeIcon from '@mui/icons-material/Code';
import SpeedIcon from '@mui/icons-material/Speed';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const BusquedaSemanticaEmbeddings = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Tecnologías de Embeddings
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
        <Box sx={{ p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <BusinessIcon />
              <Typography variant="h6">Tecnologías Evaluadas para Embeddings</Typography>
          </Stack>
        </Box>

        {/* Cohere */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <BusinessIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Cohere: Nuestra Elección Principal</Typography>
              <Typography paragraph>
                Después de evaluar diversas opciones, seleccionamos Cohere como nuestra tecnología principal para la generación de embeddings por su excelente equilibrio entre precisión, rendimiento y costo.
              </Typography>
              
              <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                <Chip label="Alto Rendimiento" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
                <Chip label="Multilingüe" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
                <Chip label="Escalable" sx={{ bgcolor: '#FFE8E8', color: '#7F1A1A' }} />
              </Stack>
            </Box>
          </Stack>
        </Box>

        {/* API y Servicios */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CodeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>API y Servicios de Cohere</Typography>
              <Typography paragraph>
                Cohere proporciona una API robusta y fácil de implementar para la generación de embeddings, permitiéndonos transformar texto en vectores numéricos de alta calidad.
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • API REST simple y bien documentada<br/>
                • Soporte para múltiples modelos de embeddings<br/>
                • Procesamiento por lotes eficiente<br/>
                • SDKs disponibles para diversos lenguajes de programación
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Rendimiento */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SpeedIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Rendimiento y Capacidades</Typography>
              <Typography paragraph>
                Los modelos de Cohere ofrecen un excelente equilibrio entre rendimiento y precisión, destacando en múltiples aspectos:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Vectores de 384 dimensiones, optimizados para representación compacta pero efectiva<br/>
                • Procesamiento rápido para aplicaciones en tiempo real<br/>
                • Soporte multilingüe robusto en más de 100 idiomas<br/>
                • Alta precisión en la captura de relaciones semánticas
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Alternativas Evaluadas */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CompareArrowsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Otras Tecnologías Evaluadas</Typography>
              <Typography paragraph>
                Durante nuestra fase de investigación, también evaluamos:
              </Typography>
              <Typography component="div" sx={{ pl: 2, mb: 2 }}>
                <strong>Anthropic:</strong> Ofrece modelos avanzados con alta precisión, pero con costos más elevados para nuestro volumen de datos.<br/><br/>
                <strong>OpenAI Embeddings:</strong> Excelente calidad pero orientado a usos más generales que nuestras necesidades específicas de biblioteca digital.<br/><br/>
                <strong>Modelos Open Source:</strong> Alternativas como Sentence-BERT que ofrecen flexibilidad pero requieren mayor infraestructura propia.
              </Typography>
              <Typography>
                Tras un análisis comparativo exhaustivo, Cohere demostró ser la opción más adecuada para nuestras necesidades específicas, ofreciendo el mejor equilibrio entre precisión, velocidad y costo.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Análisis de Costos */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <MonetizationOnIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Análisis de Costos</Typography>
              <Typography paragraph>
                Para nuestra biblioteca digital BARPE con aproximadamente 3,254 libros y 53,840 páginas, realizamos un análisis detallado de costos:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Precio de Cohere: $0.10 por millón de tokens para embeddings<br/>
                • Estimación de tokens por página: ~500 tokens<br/>
                • Costo total para toda la biblioteca: Optimizado mediante estrategias de chunking inteligente<br/>
                • Costo por libro: Considerablemente menor en comparación con alternativas
              </Typography>
              <Typography sx={{ mt: 2, fontStyle: 'italic' }}>
                Implementamos estrategias de optimización como chunking inteligente, procesamiento por lotes y embeddings incrementales para reducir costos manteniendo la calidad.
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default BusquedaSemanticaEmbeddings;