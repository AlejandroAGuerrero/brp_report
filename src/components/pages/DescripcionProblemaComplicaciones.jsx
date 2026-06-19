import React, { useState } from 'react';
import { Typography, Box, Paper, Stack, Divider, Grid, Chip, Button, Modal } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import FilterNoneIcon from '@mui/icons-material/FilterNone';
import WaterDamageIcon from '@mui/icons-material/WaterDamage';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SplitscreenIcon from '@mui/icons-material/Splitscreen';
import QuestionMarkIcon from '@mui/icons-material/QuestionMark';
import InfoIcon from '@mui/icons-material/Info';
import AssessmentIcon from '@mui/icons-material/Assessment';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const DescripcionProblemaComplicaciones = () => {
  const [openModal, setOpenModal] = useState(false);
  
  const handleOpenModal = () => {
    setOpenModal(true);
  };
  
  const handleCloseModal = () => {
    setOpenModal(false);
  };
  
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Complicaciones en la Descripción de Imágenes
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
          label="FASE 2: COMPLICACIONES DETECTADAS" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#e74c3c',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <ErrorOutlineIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Problema en el Flujo de Trabajo</Typography>
            <Typography variant="body1" paragraph>
              Como primer paso, se diseñó un prompt para la obtención de descripciones de imágenes en las páginas. Sin embargo, este presentó diferentes problemas en su implementación.
            </Typography>
            <Typography variant="body1" paragraph>
              El prompt operaba "a ciegas", intentando describir elementos visuales sin información contextual suficiente sobre la cantidad, tipo y ubicación de las imágenes en cada página.
            </Typography>
            <Button 
              variant="outlined" 
              startIcon={<VisibilityIcon />} 
              onClick={handleOpenModal}
              size="small"
              sx={{ mt: 1, mb: 2 }}
            >
              Ver prompt
            </Button>
          </Box>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* Modal para mostrar el prompt */}
        <Modal
          open={openModal}
          onClose={handleCloseModal}
          aria-labelledby="prompt-modal-title"
        >
          <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: '90%', sm: 600 },
            maxHeight: '80vh',
            overflow: 'auto',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2
          }}>
            <Typography id="prompt-modal-title" variant="h6" component="h2" gutterBottom>
              Prompt de Descripción de Imágenes
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ 
              p: 2, 
              bgcolor: '#f5f5f5', 
              border: '1px solid #e0e0e0',
              borderRadius: 1,
              fontFamily: 'monospace',
              whiteSpace: 'pre-wrap'
            }}>
              {`Describe todas las imágenes, diagramas, ilustraciones y elementos visuales presentes en esta página del libro. 
              
Proporciona descripciones detalladas que incluyan:
- El contenido visual representado
- Ubicación aproximada en la página
- Relevancia respecto al texto circundante
- Cualquier texto o etiquetas dentro de las imágenes

No describas elementos decorativos menores o marcas de agua.`}
            </Box>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <Button onClick={handleCloseModal}>Cerrar</Button>
            </Box>
          </Box>
        </Modal>

        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <AssessmentIcon sx={{ color: '#e74c3c', mt: 0.5 }} />
          <Typography variant="h6" component="h3">
            Problemas Principales Identificados
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%', bgcolor: '#fff7f7' }}>
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <FilterNoneIcon sx={{ color: '#e74c3c' }} />
                <Box>
                  <Typography variant="h6" component="h3">
                    Omisión de Imágenes
                  </Typography>
                </Box>
              </Stack>
              
              <Box sx={{ pl: 5 }}>
                <Typography variant="body2" paragraph>
                  Se refiere a cuando no se describen algunas imágenes en páginas que contienen más de 1.
                </Typography>
                
                <Box sx={{ mb: 2, bgcolor: '#f8d7da', p: 1, borderRadius: 1 }}>
                  <Typography variant="body2" fontWeight="medium">
                    Impacto: Pérdida de información visual importante para el usuario.
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%', bgcolor: '#fff7f7' }}>
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <WaterDamageIcon sx={{ color: '#e74c3c' }} />
                <Box>
                  <Typography variant="h6" component="h3">
                    Marcas de Agua
                  </Typography>
                </Box>
              </Stack>
              
              <Box sx={{ pl: 5 }}>
                <Typography variant="body2" paragraph>
                  Se refiere a descripciones de las marcas de agua ya vistas en pruebas anteriores.
                </Typography>
                
                <Box sx={{ mb: 2, bgcolor: '#f8d7da', p: 1, borderRadius: 1 }}>
                  <Typography variant="body2" fontWeight="medium">
                    Impacto: Distracción con información irrelevante para el contenido.
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%', bgcolor: '#fff7f7' }}>
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <AutoFixHighIcon sx={{ color: '#e74c3c' }} />
                <Box>
                  <Typography variant="h6" component="h3">
                    Descripciones Innecesarias
                  </Typography>
                </Box>
              </Stack>
              
              <Box sx={{ pl: 5 }}>
                <Typography variant="body2" paragraph>
                  Se refiere a aquellas descripciones de ilustraciones decorativas o de elementos que no aportan a la información.
                </Typography>
                
                <Box sx={{ 
                  p: 1, 
                  bgcolor: '#f8d7da', 
                  borderRadius: 1, 
                  mb: 1 
                }}>
                  <Typography variant="body2" fontWeight="medium">
                    Impacto: Sobrecarga de información no relevante para el usuario.
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 2, height: '100%', bgcolor: '#fff7f7' }}>
              <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                <SplitscreenIcon sx={{ color: '#e74c3c' }} />
                <Box>
                  <Typography variant="h6" component="h3">
                    Divisiones Innecesarias
                  </Typography>
                </Box>
              </Stack>
              
              <Box sx={{ pl: 5 }}>
                <Typography variant="body2" paragraph>
                  Cuando 1 imagen se describe como si fueran 2.
                </Typography>
                
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  bgcolor: '#f8d7da', 
                  p: 1, 
                  borderRadius: 1, 
                  mb: 1 
                }}>
                  <Typography variant="body2" fontWeight="medium">
                    Impacto: Confusión en la interpretación del contenido (baja prioridad).
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 3 }} />
        
        <Box>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
            <QuestionMarkIcon sx={{ color: '#e74c3c' }} />
            <Typography variant="h6" component="h3">
              Carencia de Información Específica
            </Typography>
          </Stack>
          
          <Box sx={{ 
            bgcolor: '#ffeaea', 
            p: 3, 
            borderRadius: 2,
            border: '1px solid #f5b7b1',
            mb: 3 
          }}>
            <Typography variant="body1" paragraph>
              Estos problemas se originaban porque nuestro sistema no proporcionaba:
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#fff', 
                  borderRadius: 2,
                  height: '100%',
                  border: '1px solid #e74c3c'
                }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <InfoIcon color="error" />
                    <Typography variant="subtitle1" fontWeight="bold">
                      Tipo de Imágenes
                    </Typography>
                  </Stack>
                  <Typography variant="body2">
                    No se identificaba si eran gráficos, fotografías, diagramas, ilustraciones decorativas o marcas de agua.
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#fff', 
                  borderRadius: 2,
                  height: '100%',
                  border: '1px solid #e74c3c'
                }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <InfoIcon color="error" />
                    <Typography variant="subtitle1" fontWeight="bold">
                      Cantidad de Imágenes
                    </Typography>
                  </Stack>
                  <Typography variant="body2">
                    No se cuantificaba el número exacto de elementos visuales presentes en cada página del documento.
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#fff', 
                  borderRadius: 2,
                  height: '100%',
                  border: '1px solid #e74c3c'
                }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <InfoIcon color="error" />
                    <Typography variant="subtitle1" fontWeight="bold">
                      Ubicación Exacta
                    </Typography>
                  </Stack>
                  <Typography variant="body2">
                    No se determinaba la posición específica de cada imagen dentro de la página para su correcta referenciación.
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#fff', 
                  borderRadius: 2,
                  height: '100%',
                  border: '1px solid #e74c3c'
                }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <InfoIcon color="error" />
                    <Typography variant="subtitle1" fontWeight="bold">
                      Relevancia Visual
                    </Typography>
                  </Stack>
                  <Typography variant="body2">
                    No se evaluaba la importancia de cada elemento visual en relación con el contenido del documento.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
          
          <Box sx={{ 
            bgcolor: '#f8f9fa', 
            p: 2, 
            borderRadius: 2,
            border: '1px solid #e0e0e0'
          }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Conclusión
            </Typography>
            <Typography variant="body2" paragraph>
              Estas limitaciones demostraron que el principal problema no estaba en la capacidad de identificar o describir, sino en la conexión entre ambos procesos. El sistema necesitaba un puente que transmitiera información contextual más rica entre las etapas de procesamiento.
            </Typography>
          </Box>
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
            <ArrowDownwardIcon sx={{ color: '#e74c3c', fontSize: 30 }} />
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default DescripcionProblemaComplicaciones; 