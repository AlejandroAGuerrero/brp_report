import React, { useState } from 'react';
import { Typography, Box, Paper, Stack, Button, Modal, IconButton, Chip } from '@mui/material';
import ImageSearchIcon from '@mui/icons-material/ImageSearch';
import CloseIcon from '@mui/icons-material/Close';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ScrollToTop from '../ScrollToTop';

const IdentificacionImagenesProblemaMetodos = () => {
  const [openPromptModal, setOpenPromptModal] = useState(false);

  const handleOpenPromptModal = () => setOpenPromptModal(true);
  const handleClosePromptModal = () => setOpenPromptModal(false);

  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80%',
    maxWidth: 700,
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 24,
    overflow: 'hidden',
  };

  const modalHeaderStyle = {
    background: 'linear-gradient(90deg, #3498db 0%, #2980b9 100%)',
    color: 'white',
    p: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const modalContentStyle = {
    p: 3,
    maxHeight: '70vh',
    overflowY: 'auto',
  };

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Métodos de Identificación de Imágenes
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
          label="FASE 2: PRIMEROS MÉTODOS DE SOLUCIÓN" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#27ae60',
            color: 'white',
            fontWeight: 'bold'
          }}
        />

        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <ImageSearchIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Primeros Enfoques: Métodos de Identificación</Typography>
            <Typography variant="body1" paragraph>
              Una vez identificado el problema principal, se procedió a implementar una solución inicial. Se desarrolló un prompt especializado para analizar las páginas y determinar la presencia de imágenes, símbolos o ilustraciones. Este enfoque permitía:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              mb: 2 
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Clasificación binaria: identificar si una página contiene o no elementos visuales
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Procesamiento por lotes: analizar grandes volúmenes de páginas
              </Typography>

            </Box>
            
            <Typography variant="body1" paragraph>
              El método de identificación se basó en la utilización de modelos de visión artificial capaces de analizar el contenido visual de las páginas digitalizadas. La implementación técnica consistió en:
            </Typography>
            
            <ul>
              <li>
                <Typography paragraph>
                  <strong>Preprocesamiento de imágenes:</strong> Normalización y mejora de la calidad de las páginas escaneadas para facilitar el análisis.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Sistema de clasificación binaria:</strong> Implementación de un método de decisión basado en umbrales de confianza para determinar la presencia de imágenes relevantes.
                </Typography>
              </li>
            </ul>
            
            <Typography variant="body1" paragraph>
              El prompt principal utilizado para esta tarea fue diseñado con la siguiente estructura:
            </Typography>
            
            <Box sx={{ 
              display: 'flex',
              justifyContent: 'center',
              mb: 3 
            }}>
              <Button 
                variant="contained" 
                onClick={handleOpenPromptModal}
                sx={{
                  bgcolor: '#3498db',
                  '&:hover': {
                    bgcolor: '#2980b9',
                  }
                }}
              >
                Ver Prompt
              </Button>
            </Box>
            
            <Typography variant="body1">
              Este enfoque permitió optimizar el procesamiento posterior, asegurando que los recursos computacionales más intensivos (generación de descripciones detalladas) se utilizaran exclusivamente en las páginas donde realmente aportarían valor informativo adicional.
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
                <ArrowDownwardIcon sx={{ color: '#27ae60', fontSize: 30 }} />
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>

      {/* Modal para mostrar el prompt completo */}
      <Modal
        open={openPromptModal}
        onClose={handleClosePromptModal}
        aria-labelledby="modal-prompt"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-prompt">
              Prompt de Identificación de Imágenes
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={handleClosePromptModal}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography variant="body1" paragraph>
              Actúa como un experto en documentos históricos y visión artificial. Analiza una página de un libro antiguo y determina si contiene ilustraciones significativas además de texto. Considera como ilustraciones únicamente las figuras o escenas detalladas, ignorando decoraciones como bordes, líneas, sombras, texturas de papel, tablas que solo organizan texto, así como sellos, marcas de agua e imágenes en el pie de página, la parte inferior izquierda, inferior derecha y las esquinas inferiores.
            </Typography>

            <Typography variant="body1" paragraph>
              Debes:
            </Typography>

            <ul>
              <li>
                <Typography paragraph>
                  Ignorar figuras humanas y anuncios ilustrativos en el pie de página.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Diferenciar entre ilustraciones intencionales y decorativas.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Ignorar sellos, marcas de agua e imágenes situadas en el pie de página, así como aquellas ubicadas en la parte inferior izquierda, inferior derecha y las esquinas inferiores.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Evaluar el contexto histórico y las técnicas de impresión de la época.
                </Typography>
              </li>
            </ul>

            <Typography variant="body1" paragraph>
              Proporciona tu respuesta en formato JSON, indicando si la página contiene ilustraciones significativas y, en caso afirmativo, el número de ilustraciones relevantes. El formato debe ser el siguiente:
            </Typography>

            <Box sx={{ 
              bgcolor: '#f5f5f5', 
              p: 2, 
              borderRadius: 2,
              fontFamily: 'monospace',
              mb: 2 
            }}>
              <pre style={{ margin: 0 }}>
{`{
  "images": "Si/No",
  "number": "cantidad de imagenes"
}`}
              </pre>
            </Box>

            <Typography variant="body1">
              Si la página solo contiene texto:
            </Typography>

            <Box sx={{ 
              bgcolor: '#f5f5f5', 
              p: 2, 
              borderRadius: 2,
              fontFamily: 'monospace'
            }}>
              <pre style={{ margin: 0 }}>
{`{
  "images": "No",
  "number": "0"
}`}
              </pre>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default IdentificacionImagenesProblemaMetodos; 