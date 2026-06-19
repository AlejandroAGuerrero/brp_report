import React, { useState } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack, 
  Chip, 
  Button,
  Modal,
  Grid,
  Card,
  CardMedia,
  Divider
} from '@mui/material';
import GradingIcon from '@mui/icons-material/Grading';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import ScrollToTop from '../ScrollToTop';

const CalidadDescripcionesProblemaEvaluacion = () => {
  // Estado para controlar la apertura del modal de comparación
  const [openModal, setOpenModal] = useState(false);
  
  // Estados para el visor de imágenes
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // URL de la imagen de ejemplo
  const imagenEjemplo = '/images/examples/calidad_descripciones_example.png';

  // Manejadores para el modal
  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  // Funciones para el visor de imágenes
  const handleOpenImageViewer = () => {
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
    setImageViewerOpen(true);
  };

  const handleCloseImageViewer = () => {
    setImageViewerOpen(false);
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setImagePosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (zoomLevel > 1) {
      setIsDragging(true);
      setDragStart({ 
        x: e.clientX - imagePosition.x, 
        y: e.clientY - imagePosition.y 
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoomLevel > 1) {
      setImagePosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Ejemplos de descripciones estructuradas
  const descripcionBajaCalidad = {
    items: [
      {
        titulo: "Paisaje zapatista, 1915",
        descripcion: "La imagen superior presenta un cuadro titulado 'Paisaje zapatista', realizado en 1915. Está pintado en un estilo que minimiza el color, utilizando tonalidades de negro, blanco y gris. La composición incluye formas abstractas que sugieren figuras humanas y paisajes montañosos. Las figuras parecen entrelazarse con el entorno, y hay elementos como un rifle y un sombrero que evocan la temática revolucionaria. La técnica parece ser un uso estilizado de la pintura en óleo, con un enfoque en la geometría y una cierta rigidez en las formas."
      },
      {
        titulo: "Bodegón, 1918",
        descripcion: "La imagen inferior muestra un 'Bodegón' de 1918, también en óleo sobre tela. Este cuadro presenta un arreglo de frutas en un recipiente, con un estilo sombreadamente realista que resalta las texturas de las frutas y el paño que las envuelve. Las tonalidades predominantes son grises y blancos, creando un efecto dramático y contrastante. Las frutas parecen estar dispuestas de manera que sugieren un sentido de movimiento, mientras el fondo es más sutil, enfatizando el foco en el arreglo. El uso del espacio y el contraste en la obra son notables, ofreciendo una sensación de profundidad."
      }
    ]
  };
  
  const descripcionAltaCalidad = {
    items: [
      {
        titulo: "Paisaje Zapatista",
        descripcion: "Reproducción en blanco y negro de una pintura al óleo sobre tela, realizada en 1915, con estilo cubista o cercano al cubismo. La imagen presenta una composición fragmentada donde se aprecian formas geométricas que representan un paisaje montañoso, posiblemente con figuras humanas y un rifle, elementos que aluden a la temática zapatista. El uso del claroscuro es notable, con áreas de intenso contraste entre luces y sombras. La representación es abstracta, con una clara descomposición de las formas, característica del arte de principios del siglo XX."
      },
      {
        titulo: "Bodegón",
        descripcion: "Reproducción monocromática de un bodegón al óleo sobre tela pintado en 1918. Muestra una composición donde se representan diversas frutas (manzanas, peras) dispuestas en un cesto o sobre un mantel. Las pinceladas son visibles, dando una textura pastosa a la representación. Se aprecia un estilo de pintura que se aleja del realismo fotográfico, buscando una mayor expresión plástica a través de la simplificación de las formas y el énfasis en la composición."
      }
    ]
  };
  
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Criterios de Evaluación de Calidad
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
          label="FASE 1: CRITERIOS DE EVALUACIÓN" 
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
          <GradingIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Criterios de Evaluación: Punto de Partida</Typography>
            <Typography variant="body1" paragraph>
              Una vez superados los desafíos iniciales para identificar correctamente las imágenes y generar descripciones para ellas, surgió un nuevo nivel de complejidad relacionado con la calidad de dichas descripciones. El problema principal era garantizar que la descripción generada fuera 90% precisa a lo que se veía en la imagen.
            </Typography>
            <Typography variant="body1" paragraph>
              El criterio fundamental de evaluación se centraba en la precisión representativa: ¿capturaba la descripción todos los elementos relevantes de la imagen? Por ejemplo, si la ilustración correspondía a una pintura de un artista reconocido, la descripción debería incluir no solo los elementos visuales, sino también datos contextuales significativos como el nombre del pintor o el estilo artístico.
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              mb: 3 
            }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Criterios Fundamentales de Evaluación
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Precisión representativa:</strong> ¿Captura la descripción todos los elementos relevantes de la imagen con precisión?
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Contextualización:</strong> ¿Incluye información relevante como autor, estilo o época cuando es apropiado?
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Relevancia:</strong> ¿Se enfoca en los elementos verdaderamente importantes, omitiendo detalles irrelevantes?
              </Typography>
            </Box>
            
            <Box sx={{ 
              bgcolor: '#e8f4fd', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #bbdefb',
              mb: 3 
            }}>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Metodología de Evaluación
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Comparación directa:</strong> Contraste entre imagen original y descripción generada
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Validación cruzada:</strong> Múltiples revisores para eliminar sesgos individuales
              </Typography>
              <Typography variant="body1">
                • <strong>Retroalimentación iterativa:</strong> Proceso de mejora continua basado en hallazgos recurrentes
              </Typography>
            </Box>
            
            <Typography variant="body1">
              Estos criterios permitieron establecer un marco sistemático para evaluar la calidad de las descripciones, identificar áreas de mejora y orientar el proceso de refinamiento del sistema de generación de descripciones.
            </Typography>
            
            {/* Botón para mostrar comparativa de descripciones */}
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
              <Button 
                variant="contained" 
                color="primary" 
                startIcon={<CompareArrowsIcon />}
                onClick={handleOpenModal}
              >
                Ver Ejemplos de Evaluación de Calidad
              </Button>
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
          </Box>
        </Stack>
      </Paper>
      
      {/* Modal de comparación de descripciones */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="modal-evaluacion-calidad"
      >
        <Box sx={{ 
          position: 'absolute', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)', 
          width: '90%', 
          maxWidth: 1200, 
          bgcolor: 'background.paper',
          boxShadow: 24,
          borderRadius: 2,
          p: 4,
          maxHeight: '90vh',
          overflow: 'auto'
        }}>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
            <GradingIcon />
            <Typography variant="h6" id="modal-evaluacion-calidad">Ejemplos de Evaluación de Calidad</Typography>
          </Stack>

          {/* Imagen del documento original */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              Imagen de Ejemplo:
            </Typography>
            <Card>
              <CardMedia
                component="img"
                image={imagenEjemplo}
                alt="Imagen de ejemplo para evaluación"
                sx={{ 
                  height: 300, 
                  objectFit: 'contain',
                  cursor: 'zoom-in',
                  bgcolor: '#f5f5f5'
                }}
                onClick={handleOpenImageViewer}
              />
            </Card>
          </Box>

          <Typography paragraph>
            A continuación se muestran dos ejemplos de descripciones con diferentes niveles de calidad para las mismas imágenes:
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 2, bgcolor: '#ffebee', height: '100%' }}>
                <Typography variant="h6" gutterBottom sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  color: '#c62828'
                }}>
                  Descripción de Nivel Básico
                </Typography>
                <Divider sx={{ mb: 2 }} />
                
                {/* Primera obra */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {descripcionBajaCalidad.items[0].titulo}
                  </Typography>
                  
                  <Box sx={{ p: 2, bgcolor: 'rgba(0,0,0,0.03)', borderRadius: 1, mb: 2 }}>
                    <Typography variant="body2" paragraph sx={{ 
                      lineHeight: 1.6, 
                      textAlign: 'justify',
                      mb: 0
                    }}>
                      {descripcionBajaCalidad.items[0].descripcion}
                    </Typography>
                  </Box>
                </Box>
                
                {/* Separador entre obras */}
                <Divider sx={{ my: 2 }} />
                
                {/* Segunda obra */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {descripcionBajaCalidad.items[1].titulo}
                  </Typography>
                  
                  <Box sx={{ p: 2, bgcolor: 'rgba(0,0,0,0.03)', borderRadius: 1 }}>
                    <Typography variant="body2" paragraph sx={{ 
                      lineHeight: 1.6, 
                      textAlign: 'justify',
                      mb: 0
                    }}>
                      {descripcionBajaCalidad.items[1].descripcion}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 2, bgcolor: '#e8f5e9', height: '100%' }}>
                <Typography variant="h6" gutterBottom sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  color: '#2e7d32'
                }}>
                  Descripción de Alta Calidad
                </Typography>
                <Divider sx={{ mb: 2 }} />
                
                {/* Primera obra */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {descripcionAltaCalidad.items[0].titulo}
                  </Typography>
                  
                  <Box sx={{ p: 2, bgcolor: 'rgba(0,0,0,0.03)', borderRadius: 1, mb: 2 }}>
                    <Typography variant="body2" paragraph sx={{ 
                      lineHeight: 1.6, 
                      textAlign: 'justify',
                      mb: 0
                    }}>
                      {descripcionAltaCalidad.items[0].descripcion}
                    </Typography>
                  </Box>
                </Box>
                
                {/* Separador entre obras */}
                <Divider sx={{ my: 2 }} />
                
                {/* Segunda obra */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {descripcionAltaCalidad.items[1].titulo}
                  </Typography>
                  
                  <Box sx={{ p: 2, bgcolor: 'rgba(0,0,0,0.03)', borderRadius: 1 }}>
                    <Typography variant="body2" paragraph sx={{ 
                      lineHeight: 1.6, 
                      textAlign: 'justify',
                      mb: 0
                    }}>
                      {descripcionAltaCalidad.items[1].descripcion}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          </Grid>
          
          <Box sx={{ mt: 3, textAlign: 'right' }}>
            <Button 
              variant="contained" 
              color="primary" 
              startIcon={<ZoomInIcon />}
              onClick={handleOpenImageViewer}
              sx={{ mr: 2 }}
            >
              Ver Imagen Ampliada
            </Button>
            <Button 
              onClick={handleCloseModal} 
              variant="outlined" 
              color="primary"
            >
              Cerrar
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* Modal para el visor de imágenes */}
      <Modal
        open={imageViewerOpen}
        onClose={handleCloseImageViewer}
        aria-labelledby="image-viewer-modal"
      >
        <Box sx={{ 
          position: 'absolute', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)', 
          width: '90%', 
          height: '90%', 
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 0,
          borderRadius: 2,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            bgcolor: '#1976d2',
            color: 'white',
            p: 1
          }}>
            <Typography variant="h6">
              Visor de Imagen - Vista Ampliada
            </Typography>
            <Box>
              <Button 
                onClick={handleZoomOut} 
                variant="contained" 
                color="inherit" 
                size="small" 
                sx={{ minWidth: '40px', mr: 1 }}
                startIcon={<ZoomOutIcon />}
              >
                -
              </Button>
              <Button 
                onClick={handleResetZoom} 
                variant="contained" 
                color="inherit" 
                size="small" 
                sx={{ mr: 1 }}
                startIcon={<SettingsBackupRestoreIcon />}
              >
                {(zoomLevel * 100).toFixed(0)}%
              </Button>
              <Button 
                onClick={handleZoomIn} 
                variant="contained" 
                color="inherit" 
                size="small" 
                sx={{ minWidth: '40px', mr: 1 }}
                startIcon={<ZoomInIcon />}
              >
                +
              </Button>
              <Button 
                onClick={handleCloseImageViewer} 
                variant="contained" 
                color="error" 
                size="small"
              >
                Cerrar
              </Button>
            </Box>
          </Box>
          <Box 
            sx={{ 
              flex: 1,
              overflow: 'hidden',
              position: 'relative',
              bgcolor: '#000',
              cursor: zoomLevel > 1 ? 'move' : 'default'
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <img 
              src={imagenEjemplo}
              alt="Imagen ampliada para evaluación"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) translate(${imagePosition.x}px, ${imagePosition.y}px) scale(${zoomLevel})`,
                maxWidth: '100%',
                maxHeight: '100%',
                transition: isDragging ? 'none' : 'transform 0.1s ease-out'
              }}
            />
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default CalidadDescripcionesProblemaEvaluacion; 