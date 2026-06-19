import React, { useState } from 'react';
import { Typography, Box, Paper, Stack, Chip, Link, Button, Modal, Divider } from '@mui/material';
import LoopIcon from '@mui/icons-material/Loop';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TableChartIcon from '@mui/icons-material/TableChart';
import TitleIcon from '@mui/icons-material/Title';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import ScrollToTop from '../ScrollToTop';

const CalidadDescripcionesProcesoIteraciones = () => {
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
        Iteraciones y Mejora Continua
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
          label="FASE 6: ITERACIONES FINALES" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#4caf50',
            color: 'white',
            fontWeight: 'bold'
          }}
        />
        
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3, mt: 3 }}>
          <LoopIcon sx={{ color: '#4caf50', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Ciclo de Refinamiento Progresivo</Typography>
            <Typography variant="body1" paragraph>
              El desarrollo de nuestro sistema de descripciones de calidad no fue un proceso lineal, sino un ciclo de mejora continua que nos permitió alcanzar niveles progresivamente mayores de calidad y precisión.
            </Typography>

            <Box sx={{ 
              bgcolor: '#e8f5e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c8e6c9',
              mb: 2 
            }}>
              <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
                Iteración 1: Establecimiento de Base
              </Typography>
              <Typography variant="body1" paragraph>
                La primera versión se centró en garantizar la correcta estructura básica de las descripciones. Mediante revisión manual y ajustes de ingeniería de prompts, logramos un 75% de descripciones correctamente estructuradas.
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: '#e8f5e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c8e6c9',
              mb: 3 
            }}>
              <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
                Iteración 2: Refinamiento Final
              </Typography>
              <Typography variant="body1">
                La segunda iteración incorporó la retroalimentación de expertos y usuarios reales, centrándose en agregar el valor contextual y cultural que necesitaban los usuarios. Esto elevó la utilidad percibida de las descripciones al 92%.
              </Typography>
            </Box>
            
            {/* Nueva sección sobre la estructura específica del entrenamiento */}
            <Box sx={{ 
              bgcolor: '#f0f7ee', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c8e6c9',
              mb: 3,
              mt: 2
            }}>
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <TitleIcon sx={{ color: '#4caf50', mt: 0.5 }} />
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
                    Estructura Específica del Entrenamiento
                  </Typography>
                  <Typography variant="body1" paragraph>
                    En nuestros entrenamientos, similares al visto anteriormente, incorporamos una mejora significativa: cada descripción debía incluir un título inicial, ya fuera generado específicamente en relación a la ilustración o tomado directamente del título original presente en la imagen. 
                  </Typography>
                  <Typography variant="body1" paragraph>
                    Además, se instruyó al modelo para describir de manera precisa los elementos presentes en cada imagen o ilustración, detallando características visuales, estilo artístico, vestimenta, gestos y el contexto histórico o cultural sugerido.
                  </Typography>
                  
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 2 }}>
                    <TableChartIcon sx={{ color: '#4caf50' }} />
                    <Typography variant="body1">
                      Consulta nuestra tabla de entrenamiento completa: 
                      <Link 
                        href="https://docs.google.com/spreadsheets/d/1cvka19xuHGBhbY08pNafXsFtXsd1O7zv9_w8g7PTwxQ/edit?gid=0#gid=0" 
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ ml: 1 }}
                      >
                        Ver tabla de entrenamiento
                      </Link>
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </Box>

            {/* Sección Gemini Flash 1.5 */}
            <Box sx={{ 
              bgcolor: '#e0f2f1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #b2dfdb',
              mb: 3
            }}>
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <SmartToyIcon sx={{ color: '#00897b', mt: 0.5 }} />
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
                    Implementación Actual: Gemini Flash 1.5
                  </Typography>
                  <Typography variant="body1" paragraph>
                    Actualmente, hemos incorporado Gemini Flash 1.5 a nuestro sistema de generación de descripciones. Esta implementación ha mostrado resultados significativamente superiores, alcanzando una precisión en el rango del 90% al 95% en la generación de descripciones detalladas y contextualmente relevantes.
                  </Typography>
                  <Typography variant="body1">
                    La velocidad de procesamiento y la calidad de las descripciones generadas por este modelo avanzado han permitido mejorar notablemente la experiencia de los usuarios finales, consolidando así el sistema como una herramienta confiable para la accesibilidad de contenido visual en documentos históricos.
                  </Typography>
                  
                  <Button 
                    variant="outlined" 
                    startIcon={<VisibilityIcon />} 
                    onClick={handleOpenModal}
                    size="small"
                    sx={{ mt: 2 }}
                    color="success"
                  >
                    Ver prompt
                  </Button>
                </Box>
              </Stack>
            </Box>
          </Box>
        </Stack>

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
              Prompt de Entrenamiento para Descripciones de Imágenes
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
              {`Proporciona una descripción detallada de cualquier imagen relevante en la página de un libro antiguo, como ilustraciones, grabados o dibujos originales. Ignora sellos, marcas de agua, o elementos no pertenecientes a la imagen principal.

La descripción debe incluir:

(1) Un título para la imagen, ya sea utilizando el título original si está presente o generando uno apropiado basado en el contenido.

(2) El tema central, especificando si se trata de personas, objetos, paisajes, o escenas.

(3) Características visuales, como el estilo artístico, tipo de trazo, técnicas de sombreado, o detalles de grabado.

(4) Elementos destacados, como vestimenta, gestos, expresiones faciales, o símbolos presentes en la imagen.

(5) Contexto histórico o cultural sugerido por la imagen, si es evidente.

Describe cada elemento con precisión, proporcionando suficiente detalle para capturar la esencia de la ilustración.`}
            </Box>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <Button onClick={handleCloseModal}>Cerrar</Button>
            </Box>
          </Box>
        </Modal>
      </Paper>
    </Box>
  );
};

export default CalidadDescripcionesProcesoIteraciones; 