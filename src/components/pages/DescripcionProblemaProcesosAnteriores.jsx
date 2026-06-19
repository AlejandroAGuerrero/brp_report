import React, { useState } from 'react';
import { Typography, Box, Paper, Stack, Divider, Chip, Avatar, Button, Modal, Grid, Card, CardMedia } from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import FilterIcon from '@mui/icons-material/Filter';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import ScrollToTop from '../ScrollToTop';

const DescripcionProblemaProcesosAnteriores = () => {
  // Estado para controlar la apertura del modal de comparación
  const [openModal, setOpenModal] = useState(false);
  
  // Estados para el visor de imágenes
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // URL de la imagen de ejemplo
  const imagenEjemplo = '/images/examples/descripciones_example.png';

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

  // Ejemplos de descripciones con formato mejorado
  const descripcionModelo1 = {
    identificador: "Imagen 1",
    titulo: "Manómetro de Aire Libre y Comprimido",
    contenido: "La imagen presenta un conjunto de dos manómetros dispuestos uno junto al otro, ilustrando la diferencia entre un diseño para aire libre y otro para aire comprimido. A la izquierda, se observa un manómetro de aire libre, caracterizado por un tubo vertical con marcas de medición y una abertura superior por donde aparentemente ingresa el aire. Su cuerpo rectangular está claramente dividido en secciones que indican la presión, y su base es más ancha, proporcionando un pequeño soporte. A la derecha, contrastando con el anterior, se encuentra un manómetro de aire comprimido. Este es de diseño más compacto y forma tubular, mostrando en su parte superior una escala de medición con números que señalan los distintos niveles de presión. En su base, se distingue un pequeño mecanismo que sugiere la presencia de una válvula o una conexión para mangueras. Juntos, estos dos instrumentos ofrecen una comparación visual de las adaptaciones en el diseño de manómetros según su aplicación."
  };
  
  // Nueva estructura para la descripción del modelo 2
  const descripcionModelo2 = {
    identificador: "Imagen 1",
    items: [
      {
        titulo: "Manómetro de Aire Libre",
        descripcion: "Un dibujo técnico en blanco y negro detallado muestra un manómetro de aire libre. Se representa como un dispositivo vertical, rectangular y alargado, con una columna de líquido visible dentro de un tubo de vidrio. El tubo se encuentra dentro de una carcasa protectora, probablemente de madera, con una escala graduada que indica la medida de la presión. La parte superior del manómetro tiene una abertura en forma de embudo para la entrada de aire. La base es rectangular y maciza. El estilo del dibujo es propio de la ilustración técnica del siglo XIX, con líneas precisas y una representación detallada de sus componentes."
      },
      {
        titulo: "Manómetro de Aire Comprimido",
        descripcion: "Este dibujo técnico monocromático ilustra un manómetro de aire comprimido. A diferencia del anterior, este manómetro tiene una forma más compacta, con una caja protectora rectangular y una escala visible en la parte frontal. En la base, se observa una conexión con una tubería o válvula, sugiriendo el mecanismo de conexión al sistema de aire comprimido. La escala graduada indica las unidades de presión. La representación es lineal y clara, propia de la ilustración técnica de la época, mostrando la estructura y funcionamiento del aparato con precisión."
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
        Generación de Descripciones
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
          label="FASE 1: PUNTO DE PARTIDA" 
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
          <DescriptionIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" component="h3" sx={{ color: '#34495e' }}>
              Flujo de Trabajo
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Enfoque Secuencial
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Typography variant="body1" paragraph>
                Una vez lograda la correcta clasificación de páginas que contenían imágenes, el siguiente paso natural era generar descripciones detalladas de estos elementos visuales. El flujo de trabajo diseñado consistía en tomar únicamente las páginas previamente clasificadas como "con imagen" y enviarlas a un proceso específicamente desarrollado para generar descripciones detalladas.
              </Typography>
            </Box>
          </Box>
        </Stack>

        {/* Diagrama de flujo pequeño */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          my: 3,
          flexWrap: { xs: 'wrap', sm: 'nowrap' }
        }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            mx: 1
          }}>
            <Avatar sx={{ bgcolor: '#3498db', width: 60, height: 60, mb: 1 }}>1</Avatar>
            <Typography variant="body2" align="center">
              Clasificación de páginas
            </Typography>
          </Box>
          
          <ArrowRightAltIcon sx={{ color: '#3498db', fontSize: 40, mx: 1, display: { xs: 'none', sm: 'block' } }} />
          <ArrowDownwardIcon sx={{ color: '#3498db', fontSize: 40, my: 1, display: { xs: 'block', sm: 'none' } }} />
          
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            mx: 1
          }}>
            <Avatar sx={{ bgcolor: '#2ecc71', width: 60, height: 60, mb: 1 }}>2</Avatar>
            <Typography variant="body2" align="center">
              Filtrado de páginas con imágenes
            </Typography>
          </Box>
          
          <ArrowRightAltIcon sx={{ color: '#3498db', fontSize: 40, mx: 1, display: { xs: 'none', sm: 'block' } }} />
          <ArrowDownwardIcon sx={{ color: '#3498db', fontSize: 40, my: 1, display: { xs: 'block', sm: 'none' } }} />
          
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            mx: 1
          }}>
            <Avatar sx={{ bgcolor: '#e74c3c', width: 60, height: 60, mb: 1 }}>3</Avatar>
            <Typography variant="body2" align="center">
              Generación de descripciones
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 3 }} />

        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <FilterIcon sx={{ color: '#3498db', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" component="h3" sx={{ color: '#34495e' }}>
              Sistema de Filtrado
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Selección de Páginas Relevantes
            </Typography>
            <Box sx={{ mt: 1 }}>
              <Typography variant="body2" paragraph>
                La selección de páginas permitía un procesamiento selectivo y eficiente, enfocando los recursos computacionales únicamente en aquellas páginas que realmente contenían elementos visuales.
              </Typography>
            </Box>
          </Box>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* Sección de desafío con mayor énfasis */}
        <Paper 
          elevation={2} 
          sx={{ 
            p: 2, 
            mb: 3, 
            bgcolor: '#fff8e1', 
            border: '1px solid #ffe57f',
            borderRadius: 2
          }}
        >
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <ErrorOutlineIcon sx={{ color: '#f39c12', mt: 0.5 }} />
            <Box>
              <Typography variant="h6" component="h3" sx={{ color: '#34495e', fontWeight: 'bold' }}>
                DESAFÍO SIGUIENTE
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                Generación de Descripciones Precisas
              </Typography>
              <Typography variant="body1">
                El reto ahora consistía en desarrollar un sistema que pudiera generar descripciones adecuadas y precisas para las imágenes e ilustraciones identificadas en los documentos, un desafío considerable dada la variedad y complejidad de elementos visuales presentes en libros históricos.
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Botón para mostrar comparativa de descripciones */}
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<CompareArrowsIcon />}
            onClick={handleOpenModal}
          >
            Ver Comparativa: Resultados Iniciales vs. Actuales
          </Button>
        </Box>

        {/* Indicador visual de continuación */}
        <Box sx={{ 
          width: '100%', 
          display: 'flex', 
          justifyContent: 'center', 
          mt: 2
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

      {/* Modal de comparación de descripciones */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="modal-comparativa-descripciones"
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
            <CompareArrowsIcon />
            <Typography variant="h6" id="modal-comparativa-descripciones">Comparativa: Evolución de Resultados</Typography>
          </Stack>

          {/* Imagen del documento original */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              Imagen Original:
            </Typography>
            <Card>
              <CardMedia
                component="img"
                image={imagenEjemplo}
                alt="Imagen original"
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
            A continuación se muestra la evolución de las descripciones generadas para la misma imagen, comparando los resultados iniciales con los actuales:
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 2, bgcolor: '#fff8e1', height: '100%' }}>
                <Typography variant="h6" gutterBottom sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  color: '#e65100'
                }}>
                  Descripción - Resultado Inicial
                </Typography>
                <Divider sx={{ mb: 2 }} />
                
                {/* Descripción con formato mejorado */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                    {descripcionModelo1.identificador}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {descripcionModelo1.titulo}
                  </Typography>
                </Box>
                
                <Box sx={{ p: 1, bgcolor: 'rgba(0,0,0,0.03)', borderRadius: 1 }}>
                  <Typography variant="body2" paragraph sx={{ 
                    lineHeight: 1.6, 
                    textAlign: 'justify'
                  }}>
                    {descripcionModelo1.contenido}
                  </Typography>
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
                  Descripción - Resultado Actual
                </Typography>
                <Divider sx={{ mb: 2 }} />
                
                {/* Identificador de la imagen */}
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  {descripcionModelo2.identificador}
                </Typography>
                
                {/* Primera parte - Manómetro de Aire Libre */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {descripcionModelo2.items[0].titulo}
                  </Typography>
                  
                  <Box sx={{ p: 1, bgcolor: 'rgba(0,0,0,0.03)', borderRadius: 1, mb: 2 }}>
                    <Typography variant="body2" paragraph sx={{ 
                      lineHeight: 1.6, 
                      textAlign: 'justify',
                      mb: 0
                    }}>
                      {descripcionModelo2.items[0].descripcion}
                    </Typography>
                  </Box>
                </Box>
                
                {/* Separador entre las dos partes */}
                <Divider sx={{ my: 2 }} />
                
                {/* Segunda parte - Manómetro de Aire Comprimido */}
                <Box>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    {descripcionModelo2.items[1].titulo}
                  </Typography>
                  
                  <Box sx={{ p: 1, bgcolor: 'rgba(0,0,0,0.03)', borderRadius: 1 }}>
                    <Typography variant="body2" paragraph sx={{ 
                      lineHeight: 1.6, 
                      textAlign: 'justify',
                      mb: 0
                    }}>
                      {descripcionModelo2.items[1].descripcion}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          </Grid>
          
          <Box sx={{ 
            mt: 3, 
            p: 2, 
            bgcolor: '#e3f2fd', 
            borderRadius: 2
          }}>
            <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
              Avances Logrados
            </Typography>
            <Typography>
              Esta comparativa muestra la evolución y mejora en la calidad de las descripciones generadas. La descripción actualizada separa claramente los dos elementos de la imagen, proporcionando detalles específicos de cada manómetro, con mayor precisión técnica, contextualización histórica y atención a los detalles visuales. Se evidencia un análisis más estructurado y profundo de los elementos representados.
            </Typography>
          </Box>
          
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
              alt="Imagen ampliada"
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

export default DescripcionProblemaProcesosAnteriores; 