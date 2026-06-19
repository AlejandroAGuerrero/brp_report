import React from 'react';
import { Typography, Box, Paper, Stack, Chip, Grid, Avatar } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import ImageIcon from '@mui/icons-material/Image';
import DescriptionIcon from '@mui/icons-material/Description';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ScrollToTop from '../ScrollToTop';

const DescripcionProcesoFlujo = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Solución: Entrenamiento Especializado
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
          label="FASE 4: SOLUCIÓN PROPUESTA" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#3498db',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <LightbulbIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Entrenamiento para Múltiples Descripciones</Typography>
            <Typography variant="body1" paragraph>
              Tras identificar las limitaciones en la generación de descripciones, desarrollamos una solución basada en un entrenamiento especializado: mostrar a la IA la página completa y entrenarla para identificar y describir cada imagen individualmente.
            </Typography>
            <Typography variant="body1" paragraph>
              Este enfoque permitió que el sistema generara descripciones independientes para cada elemento visual presente en una misma página, resolviendo el problema de omisión de imágenes y mejorando la precisión descriptiva.
            </Typography>
          </Box>
        </Stack>

        {/* Representación visual del proceso */}
        <Box sx={{ 
          width: '100%', 
          p: 3, 
          bgcolor: '#f8f9fa', 
          borderRadius: 2,
          border: '1px solid #e0e0e0',
          mb: 3,
          mt: 2 
        }}>
          <Typography variant="subtitle1" sx={{ textAlign: 'center', mb: 3, fontWeight: 'bold' }}>
            Proceso de Entrenamiento Especializado
          </Typography>
          
          <Grid container spacing={2} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Paso 1 */}
            <Grid item xs={12} sm={3} sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: '#3498db', width: 60, height: 60, mb: 1 }}>
                  <MenuBookIcon />
                </Avatar>
                <Typography variant="body2" align="center" sx={{ fontWeight: 'medium' }}>
                  Página con múltiples imágenes
                </Typography>
              </Box>
            </Grid>
            
            {/* Flecha */}
            <Grid item xs={12} sm={1} sx={{ textAlign: 'center', display: { xs: 'none', sm: 'block' } }}>
              <ArrowRightAltIcon sx={{ color: '#3498db', fontSize: 30 }} />
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center', display: { xs: 'block', sm: 'none' }, my: 1 }}>
              <ArrowDownwardIcon sx={{ color: '#3498db', fontSize: 30 }} />
            </Grid>
            
            {/* Paso 2 */}
            <Grid item xs={12} sm={3} sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: '#e74c3c', width: 60, height: 60, mb: 1 }}>
                  <ImageIcon />
                </Avatar>
                <Typography variant="body2" align="center" sx={{ fontWeight: 'medium' }}>
                  Identificación de cada imagen individual
                </Typography>
              </Box>
            </Grid>
            
            {/* Flecha */}
            <Grid item xs={12} sm={1} sx={{ textAlign: 'center', display: { xs: 'none', sm: 'block' } }}>
              <ArrowRightAltIcon sx={{ color: '#3498db', fontSize: 30 }} />
            </Grid>
            <Grid item xs={12} sx={{ textAlign: 'center', display: { xs: 'block', sm: 'none' }, my: 1 }}>
              <ArrowDownwardIcon sx={{ color: '#3498db', fontSize: 30 }} />
            </Grid>
            
            {/* Paso 3 */}
            <Grid item xs={12} sm={3} sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Avatar sx={{ bgcolor: '#2ecc71', width: 60, height: 60, mb: 1 }}>
                  <DescriptionIcon />
                </Avatar>
                <Typography variant="body2" align="center" sx={{ fontWeight: 'medium' }}>
                  Generación de descripciones independientes
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ p: 3, bgcolor: '#e3f2fd', borderRadius: 2, mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <AutoAwesomeIcon sx={{ color: '#1976d2', mt: 0.5 }} />
            <Box>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Ejemplo de Entrenamiento
              </Typography>
              <Typography variant="body2" paragraph sx={{ mt: 1 }}>
                <strong>Instrucción:</strong> "Para una página con 3 imágenes diferentes, identifica cada una de ellas y genera una descripción independiente para cada elemento visual."
              </Typography>
              <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                Este entrenamiento especializado permitió que la IA aprendiera a distinguir y procesar múltiples elementos visuales en una misma página, superando la limitación de generar una sola descripción general.
              </Typography>
            </Box>
          </Stack>
        </Box>
            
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
      </Paper>
    </Box>
  );
};

export default DescripcionProcesoFlujo; 