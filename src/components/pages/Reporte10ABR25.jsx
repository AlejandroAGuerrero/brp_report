import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Grid, 
  Button, 
  Modal, 
  Card, 
  CardContent, 
  CardMedia, 
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import ScrollToTop from '../ScrollToTop';

const Reporte10ABR25 = () => {
  // Estados para controlar los modales
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [openComparisonModal, setOpenComparisonModal] = useState(false);
  const [selectedPage, setSelectedPage] = useState(null);

  // Agregar estos estados para el visor de imágenes
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Nuevo estado para los datos OCR cargados
  const [loadedOcrData, setLoadedOcrData] = useState({});

  // Datos base de las páginas con error (sin el texto OCR completo)
  const pagesWithErrors = [
    { 
      id: 1, 
      name: 'Página 54', 
      digest: '28c8ff014c0c3ba69443fe26cb9c586f',
      filename: 'pagina_54.pdf',
      geminiError: "Error al procesar imagen con Gemini (OCR): Invalid operation: The `response.text` quick accessor requires the response to contain a valid `Part`, but none were returned. The candidate's [finish_reason](https://ai.google.dev/api/generate-content#finishreason) is 4. Meaning that the model was reciting from copyrighted material.",
      ocrFile: 'pagina_54_ocr.md',
      imageUrl: '/images/reports/10abr25/pagina_54.png'
    },
    { 
      id: 2, 
      name: 'Página 42', 
      digest: '28e918fa1deeae2d917749a93d2c216b',
      filename: 'pagina_42.pdf',
      geminiError: "Error al procesar imagen con Gemini (OCR): Invalid operation: The `response.text` quick accessor requires the response to contain a valid `Part`, but none were returned. The candidate's [finish_reason](https://ai.google.dev/api/generate-content#finishreason) is 4. Meaning that the model was reciting from copyrighted material.",
      ocrFile: 'pagina_42_ocr.md',
      imageUrl: '/images/reports/10abr25/pagina_42.png'
    },
    { 
      id: 3, 
      name: 'Página 53', 
      digest: '28e918fa1deeae2d917749a93d2c216b',
      filename: 'pagina_53.pdf',
      geminiError: "Error al procesar imagen con Gemini (OCR): Invalid operation: The `response.text` quick accessor requires the response to contain a valid `Part`, but none were returned. The candidate's [finish_reason](https://ai.google.dev/api/generate-content#finishreason) is 4. Meaning that the model was reciting from copyrighted material.",
      ocrFile: 'pagina_53_ocr.md',
      imageUrl: '/images/reports/10abr25/pagina_53.png'
    },
    { 
        id: 4, 
        name: 'Página 39', 
        digest: '47ad977d29ac90cf7a1bdcef49a1843c',
        filename: 'pagina_39.pdf',
        geminiError: "Error al procesar imagen con Gemini (OCR): Invalid operation: The `response.text` quick accessor requires the response to contain a valid `Part`, but none were returned. The candidate's [finish_reason](https://ai.google.dev/api/generate-content#finishreason) is 4. Meaning that the model was reciting from copyrighted material.",
        ocrFile: 'pagina_39_ocr.md',
        imageUrl: '/images/reports/10abr25/pagina_39.png'
      },
      { 
        id: 5, 
        name: 'Página 3', 
        digest: 'd41cb02d77aab96616ee2aeab15354f6',
        filename: 'pagina_3.pdf',
        geminiError: "Error al procesar imagen con Gemini (OCR): Invalid operation: The `response.text` quick accessor requires the response to contain a valid `Part`, but none were returned. The candidate's [finish_reason](https://ai.google.dev/api/generate-content#finishreason) is 4. Meaning that the model was reciting from copyrighted material.",
        ocrFile: 'pagina_3_ocr.md',
        imageUrl: '/images/reports/10abr25/pagina_3.png'
      },
      { 
        id: 6, 
        name: 'Página 4', 
        digest: 'd41cb02d77aab96616ee2aeab15354f6',
        filename: 'pagina_4.pdf',
        geminiError: "Error al procesar imagen con Gemini (OCR): Invalid operation: The `response.text` quick accessor requires the response to contain a valid `Part`, but none were returned. The candidate's [finish_reason](https://ai.google.dev/api/generate-content#finishreason) is 4. Meaning that the model was reciting from copyrighted material.",
        ocrFile: 'pagina_4_ocr.md',
        imageUrl: '/images/reports/10abr25/pagina_4.png'
      }
  ];

  // Función mejorada para cargar OCR con manejo de errores
  const loadOcrData = async (page) => {
    if (!loadedOcrData[page.id]) {
      try {
        // Usar una ruta absoluta al archivo
        const response = await fetch(`/data/ocr/10abr25/${page.ocrFile}`);
        
        // Verificar específicamente si la respuesta es texto
        const contentType = response.headers.get("content-type");
        if (response.ok && contentType && contentType.includes("text/")) {
          const text = await response.text();
          
          // Verificar que no es HTML
          if (!text.includes("<!DOCTYPE html>") && !text.includes("<html")) {
            setLoadedOcrData(prev => ({
              ...prev,
              [page.id]: text
            }));
          } else {
            console.error(`El OCR para ${page.name} parece ser HTML, no contenido de texto`);
            // Usar un valor predeterminado para mostrar
            setLoadedOcrData(prev => ({
              ...prev,
              [page.id]: `# Error al cargar OCR\n\nNo se pudo cargar el contenido OCR para ${page.name}. Por favor verifica que el archivo existe en la ruta correcta.`
            }));
          }
        } else {
          console.error(`Error al cargar OCR para ${page.name}: ${response.status}`);
          // Usar datos en memoria como respaldo
          setLoadedOcrData(prev => ({
            ...prev,
            [page.id]: getDefaultOcrContent(page.id)
          }));
        }
      } catch (error) {
        console.error("Error cargando archivo OCR:", error);
        // Usar datos en memoria como respaldo
        setLoadedOcrData(prev => ({
          ...prev,
          [page.id]: getDefaultOcrContent(page.id)
        }));
      }
    }
  };

  // Función para obtener contenido OCR predeterminado cuando falla la carga
  const getDefaultOcrContent = (pageId) => {
    // Contenido OCR predeterminado para cada página
    const defaultContent = {
      1: `no se pudo obtener el contenido OCR para la página`,
    };
    
    return defaultContent[pageId] || 'No hay contenido OCR disponible para esta página.';
  };

  // Obtener el OCR para una página específica
  const getOcrForPage = (page) => {
    return loadedOcrData[page.id] || 'Cargando datos OCR...';
  };

  // Cargar OCR al seleccionar una página
  useEffect(() => {
    if (selectedPage) {
      loadOcrData(selectedPage);
    }
  }, [selectedPage]);

  // Función para abrir modal de error y establecer la página seleccionada
  const handleOpenErrorModal = (page) => {
    setSelectedPage(page);
    setOpenErrorModal(true);
  };

  // Función para abrir modal de comparación y establecer la página seleccionada
  const handleOpenComparisonModal = (page) => {
    setSelectedPage(page);
    setOpenComparisonModal(true);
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

  // Estilos para los modales
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80%',
    maxWidth: 800,
    maxHeight: '90vh',
    overflow: 'auto',
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: 2
  };

  // Estilos para el visor de imágenes
  const imageViewerStyle = {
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
  };

  const imageContainerStyle = {
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
    bgcolor: '#000',
    cursor: zoomLevel > 1 ? 'move' : 'default'
  };

  return (
    <Box sx={{ p: 3 }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4, color: '#2c3e50' }}>
        Reporte de Análisis Comparativo: Error de Copyright en Gemini vs Mistral
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <InfoIcon sx={{ color: '#1976d2', mr: 2, fontSize: 30 }} />
          <Typography variant="h5" component="h2">
            Resumen del Análisis
          </Typography>
        </Box>
        
        <Typography paragraph>
          Este reporte presenta un análisis comparativo del procesamiento OCR entre los modelos Gemini y Mistral. 
          Durante el procesamiento de varias páginas de libros, se identificó un problema recurrente con Gemini: 
          el modelo detectaba contenido con copyright y se negaba a procesarlo, mientras que Mistral pudo procesar 
          exitosamente el mismo contenido.
        </Typography>

        <Box sx={{ 
          bgcolor: '#fff3e0', 
          p: 2, 
          borderRadius: 2,
          display: 'flex',
          alignItems: 'flex-start',
          mb: 2
        }}>
          <WarningIcon sx={{ color: '#ed6c02', mr: 2, mt: 0.5 }} />
          <Typography>
            <strong>Error de copyright en Gemini:</strong> El modelo identifica contenido protegido por 
            derechos de autor y detiene el procesamiento, retornando un código de finalización 4, que indica
            que el modelo detectó que estaba reproduciendo material con copyright.
          </Typography>
        </Box>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <CompareArrowsIcon sx={{ color: '#1976d2', mr: 2, fontSize: 30 }} />
          <Typography variant="h5" component="h2">
            Comparación de Resultados
          </Typography>
        </Box>

        <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Página</strong></TableCell>
                <TableCell><strong>Digest</strong></TableCell>
                <TableCell><strong>Gemini</strong></TableCell>
                <TableCell><strong>Mistral</strong></TableCell>
                <TableCell><strong>Acciones</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pagesWithErrors.map((page) => (
                <TableRow key={page.id}>
                  <TableCell>{page.name}</TableCell>
                  <TableCell>{page.digest.substring(0, 10)}...</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <ErrorIcon sx={{ color: 'error.main', mr: 1 }} />
                      Error de copyright
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CheckCircleIcon sx={{ color: 'success.main', mr: 1 }} />
                      Procesado correctamente
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="outlined" 
                      color="primary" 
                      size="small" 
                      onClick={() => handleOpenErrorModal(page)}
                      sx={{ mr: 1, mb: { xs: 1, sm: 0 } }}
                    >
                      Ver Error
                    </Button>
                    <Button 
                      variant="contained" 
                      color="primary" 
                      size="small"
                      onClick={() => handleOpenComparisonModal(page)}
                    >
                      Comparar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography paragraph>
          <strong>Observaciones principales:</strong>
        </Typography>
        <ul>
          <li>
            <Typography paragraph>
              Gemini detecta y respeta rigurosamente el contenido con copyright, lo que puede ser 
              beneficioso para evitar problemas legales pero limita su utilidad para el OCR de libros.
            </Typography>
          </li>
          <li>
            <Typography paragraph>
              Mistral procesa exitosamente el mismo contenido, sin restricciones por copyright, lo que 
              lo hace más adecuado para nuestro caso de uso específico.
            </Typography>
          </li>
          <li>
            <Typography paragraph>
              Este comportamiento es consistente en todos los casos analizados, lo que sugiere 
              una diferencia fundamental en cómo estos modelos gestionan el contenido con derechos de autor.
            </Typography>
          </li>
        </ul>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Box sx={{ 
          bgcolor: '#e8f5e9', 
          p: 2, 
          borderRadius: 2,
          mb: 3
        }}>
          <Typography variant="h6" gutterBottom>
            Conclusión
          </Typography>
          <Typography paragraph>
            Basándose en los resultados del análisis, Mistral emerge como la opción preferida para el 
            procesamiento OCR de libros en el proyecto BARPE, ya que no presenta las limitaciones relacionadas 
            con la detección de copyright que exhibe Gemini. Esta ventaja es crucial para nuestro objetivo 
            de procesar grandes volúmenes de contenido literario.
          </Typography>
        </Box>

        <Box sx={{ 
          bgcolor: '#e3f2fd', 
          p: 2, 
          borderRadius: 2
        }}>
          <Typography variant="h6" gutterBottom>
            Recomendaciones
          </Typography>
          <Typography paragraph>
            1. Utilizar Mistral como modelo principal para el OCR de libros en el proyecto.
          </Typography>
          <Typography paragraph>
            2. Mantener Gemini como opción secundaria para contenido donde la protección de copyright 
               no sea un problema o para tareas donde sus otras capacidades sean necesarias.
          </Typography>
          <Typography paragraph>
            3. Considerar la implementación de un sistema de fallback: intentar primero con Mistral y, 
               en caso de fallo, recurrir a métodos alternativos.
          </Typography>
        </Box>
      </Paper>

      {/* Modal para mostrar el error de Gemini en detalle */}
      <Modal
        open={openErrorModal}
        onClose={() => setOpenErrorModal(false)}
      >
        <Box sx={modalStyle}>
          {selectedPage && (
            <>
              <Typography variant="h5" component="h2" gutterBottom>
                Error de Copyright en Gemini - {selectedPage.name}
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Card>
                  <CardMedia
                    component="img"
                    image={selectedPage.imageUrl}
                    alt={`Imagen de ${selectedPage.name}`}
                    sx={{ 
                      height: 300, 
                      objectFit: 'contain',
                      cursor: 'zoom-in'
                    }}
                    onClick={handleOpenImageViewer}
                  />
                </Card>
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Mensaje de Error
                </Typography>
                <Paper elevation={2} sx={{ p: 2, bgcolor: '#ffebee' }}>
                  <Typography variant="body2" component="pre" sx={{ 
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontFamily: 'monospace',
                    color: '#d32f2f'
                  }}>
                    {selectedPage.geminiError}
                  </Typography>
                </Paper>
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Detalles del Archivo
                </Typography>
                <Box sx={{ pl: 2 }}>
                  <Typography variant="body1" gutterBottom>
                    <strong>Nombre:</strong> {selectedPage.filename}
                  </Typography>
                  <Typography variant="body1" gutterBottom>
                    <strong>Digest:</strong> {selectedPage.digest}
                  </Typography>
                </Box>
              </Box>
              
              <Box sx={{ textAlign: 'right' }}>
                <Button 
                  variant="outlined" 
                  color="primary" 
                  onClick={() => handleOpenComparisonModal(selectedPage)}
                  sx={{ mr: 1 }}
                >
                  Comparar con Mistral
                </Button>
                <Button 
                  variant="contained" 
                  onClick={() => setOpenErrorModal(false)}
                >
                  Cerrar
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Modal>

      {/* Modal para comparar Gemini vs Mistral */}
      <Modal
        open={openComparisonModal}
        onClose={() => setOpenComparisonModal(false)}
      >
        <Box sx={modalStyle}>
          {selectedPage && (
            <>
              <Typography variant="h5" component="h2" gutterBottom>
                Comparación Gemini vs Mistral - {selectedPage.name}
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Card>
                  <CardMedia
                    component="img"
                    image={selectedPage.imageUrl}
                    alt={`Imagen de ${selectedPage.name}`}
                    sx={{ 
                      height: 300, 
                      objectFit: 'contain',
                      cursor: 'zoom-in'
                    }}
                    onClick={handleOpenImageViewer}
                  />
                </Card>
              </Box>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Paper elevation={2} sx={{ p: 2, bgcolor: '#ffebee', height: '100%' }}>
                    <Typography variant="h6" gutterBottom sx={{ 
                      display: 'flex', 
                      alignItems: 'center'
                    }}>
                      <ErrorIcon sx={{ mr: 1, color: 'error.main' }} />
                      Gemini (Error)
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="body2" component="pre" sx={{ 
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      fontFamily: 'monospace'
                    }}>
                      {selectedPage.geminiError}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Paper elevation={2} sx={{ p: 2, bgcolor: '#e8f5e9', height: '100%' }}>
                    <Typography variant="h6" gutterBottom sx={{ 
                      display: 'flex', 
                      alignItems: 'center'
                    }}>
                      <CheckCircleIcon sx={{ mr: 1, color: 'success.main' }} />
                      Mistral (Éxito)
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="body2" component="pre" sx={{ 
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      fontFamily: 'monospace'
                    }}>
                      {getOcrForPage(selectedPage)}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
              
              <Box sx={{ mt: 3, textAlign: 'right' }}>
                <Button variant="contained" onClick={() => setOpenComparisonModal(false)}>
                  Cerrar
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Modal>

      {/* Agregar el modal para el visor de imágenes ampliado */}
      <Modal
        open={imageViewerOpen}
        onClose={handleCloseImageViewer}
        aria-labelledby="image-viewer-modal"
      >
        <Box sx={imageViewerStyle}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            bgcolor: '#1976d2',
            color: 'white',
            p: 1
          }}>
            <Typography variant="h6">
              {selectedPage && selectedPage.name} - Vista Ampliada
            </Typography>
            <Box>
              <Button 
                onClick={handleZoomOut} 
                variant="contained" 
                color="inherit" 
                size="small" 
                sx={{ minWidth: '40px', mr: 1 }}
              >
                -
              </Button>
              <Button 
                onClick={handleResetZoom} 
                variant="contained" 
                color="inherit" 
                size="small" 
                sx={{ mr: 1 }}
              >
                {(zoomLevel * 100).toFixed(0)}%
              </Button>
              <Button 
                onClick={handleZoomIn} 
                variant="contained" 
                color="inherit" 
                size="small" 
                sx={{ minWidth: '40px', mr: 1 }}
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
            sx={imageContainerStyle}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {selectedPage && (
              <img 
                src={selectedPage.imageUrl}
                alt={`Vista ampliada de ${selectedPage.name}`}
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
            )}
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte10ABR25;