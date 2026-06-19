import React from 'react';
import { Typography, Box, Paper, Stack, Link, Chip } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import TableChartIcon from '@mui/icons-material/TableChart';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const IdentificacionImagenesProcesoTecnicas = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Técnicas de Ajuste de Modelos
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
          label="FASE 5: TÉCNICAS DE ENTRENAMIENTO" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#8e44ad',
            color: 'white',
            fontWeight: 'bold'
          }}
        />

        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <BarChartIcon sx={{ color: '#8e44ad', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Técnicas de Ajuste de Modelos</Typography>
            <Typography variant="body1" paragraph>
              Basándonos en la investigación previa, se optó por implementar un enfoque de entrenamiento con respuesta binaria, clasificando las páginas en dos categorías simples:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              mb: 2 
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Con imagen:</strong> Páginas que contienen ilustraciones, diagramas o elementos visuales significativos
              </Typography>
              <Typography variant="body1">
                • <strong>Sin imagen:</strong> Páginas que únicamente contienen texto o elementos decorativos no relevantes
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph>
              La estrategia de ajuste de modelos se basó en dos técnicas clave que permitieron mejorar significativamente la precisión del sistema:
            </Typography>
            
            <ul>
              <li>
                <Typography paragraph>
                  <strong>Enfoque de prompt tuning:</strong> En lugar de modificar la arquitectura interna de los modelos, se optimizaron cuidadosamente las instrucciones proporcionadas al modelo para mejorar su discriminación entre tipos de elementos visuales.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Definición explícita de criterios:</strong> Se incluyeron instrucciones detalladas sobre qué considerar como "elemento visual relevante" y qué excluir específicamente.
                </Typography>
              </li>
            </ul>
            
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <TableChartIcon sx={{ color: '#27ae60' }} />
              <Typography variant="subtitle1" fontWeight="bold">Conjunto de Datos Balanceado</Typography>
            </Stack>
            
            <Typography variant="body1" paragraph>
              Para garantizar un entrenamiento equilibrado, se preparó un compendio de datos proporcional que consistía en:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#f1f8e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c5e1a5',
              mb: 2
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • 75 páginas que claramente contenían imágenes significativas
              </Typography>
              <Typography variant="body1">
                • 75 páginas que no contenían imágenes (solo texto o elementos no relevantes)
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph>
              Este conjunto balanceado incluía diversos casos de prueba para mejorar la robustez del modelo:
            </Typography>
            
            <ul>
              <li>
                <Typography paragraph>
                  <strong>Páginas con marcas de agua</strong> pero sin imágenes relevantes.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Páginas con elementos decorativos</strong> que podrían confundirse con ilustraciones.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Páginas con imágenes pequeñas pero relevantes.</strong>
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Páginas con múltiples imágenes</strong> de diferentes tamaños y posiciones.
                </Typography>
              </li>
            </ul>
            
            <Typography variant="body1">
              La tabla de entrenamiento utilizada se puede consultar en: 
              <Link 
                href="https://docs.google.com/spreadsheets/d/1BrzZC5uzeI_DNnt-2bjfe-_SSSZu5OPMIPboLgHdCq0/edit?gid=0#gid=0" 
                target="_blank"
                rel="noopener noreferrer"
                sx={{ ml: 1 }}
              >
                Ver tabla de entrenamiento
              </Link>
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
                  Ver resultados finales
                </Typography>
                <ArrowDownwardIcon sx={{ color: '#8e44ad', fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default IdentificacionImagenesProcesoTecnicas; 