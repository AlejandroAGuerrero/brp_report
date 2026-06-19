import React from 'react';
import { Typography, Box, Paper, Stack, Divider, Link, Chip } from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import TableChartIcon from '@mui/icons-material/TableChart';
import FilterNoneIcon from '@mui/icons-material/FilterNone';
import WaterDamageIcon from '@mui/icons-material/WaterDamage';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SplitscreenIcon from '@mui/icons-material/Splitscreen';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const DescripcionProcesoMetodos = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Métodos de Extracción de Características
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
          label="FASE 5: MÉTODOS DE EXTRACCIÓN" 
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
          <BuildIcon sx={{ color: '#8e44ad', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Métodos de Extracción de Características</Typography>
            <Typography variant="body1" paragraph>
              Se implementó una metodología de entrenamiento selectivo para la extracción precisa de características visuales, optimizando la respuesta del modelo para la cuantificación exacta de elementos gráficos relevantes y la discriminación efectiva de componentes decorativos no significativos en el contexto documental.
            </Typography>
            
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <TableChartIcon sx={{ color: '#27ae60' }} />
              <Typography variant="subtitle1" fontWeight="bold">Conjunto de Datos de Entrenamiento</Typography>
            </Stack>
            <Typography variant="body1" paragraph>
              Para abordar estos problemas, se creó un conjunto de entrenamiento especializado con ejemplos proporcionales a los conflictos identificados. Este conjunto incluía:
            </Typography>
            <Box sx={{ 
              bgcolor: '#f1f8e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c5e1a5',
              mb: 2
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Páginas con múltiples imágenes para corregir la omisión
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Páginas con marcas de agua para entrenar su correcta ignorancia
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Ejemplos que distinguían entre elementos decorativos y visuales significativos
              </Typography>
              <Typography variant="body1">
                • Casos de imágenes complejas que podrían malinterpretarse como múltiples
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph>
              La tabla completa de entrenamiento utilizada puede consultarse en: 
              <Link 
                href="https://docs.google.com/spreadsheets/d/1cvka19xuHGBhbY08pNafXsFtXsd1O7zv9_w8g7PTwxQ/edit?gid=0#gid=0" 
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

export default DescripcionProcesoMetodos; 