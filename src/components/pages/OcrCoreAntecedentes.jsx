import React, { useState, useEffect, useContext } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Modal,
  Grid,
  Card,
  CardMedia,
  Divider
} from '@mui/material';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import SettingsBackupRestoreIcon from '@mui/icons-material/SettingsBackupRestore';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const OcrCoreAntecedentes = () => {
  const [openModal, setOpenModal] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  // Estados para el visor de imágenes
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // URL de la imagen de ejemplo
  const imagenEjemplo = '/images/examples/ocr_example.png';

  // Función para resaltar diferencias en el texto
  const resaltarDiferencias = (textoOriginal, textoComparacion) => {
    // En una implementación real, aquí se compararían los textos
    // Para este ejemplo, simplemente envolvemos algunas palabras conocidas con spans
    
    // Palabras que sabemos que tienen errores en Tesseract
    const erroresTesseract = [
      'lo.-S I T U A C I O N', 
      'Rfo', 
      'elevacion!!S', 
      'ele Santiaguito', 
      'Maria', 
      'ZaPote', 
      'ceo-o', 
      'aacia', 
      'Obsenactones', 
      'lng.', 
      'temblante', 
      'alguno■',
      'MUSEO NACIONAL DE ARTE'
    ];
    
    // Palabras correctas en Gemini
    const correccionesGemini = [
      '1o.—SITUACION', 
      'Río', 
      'elevaciones', 
      'de Santiaguito', 
      'María', 
      'Zapote', 
      'cerro', 
      'Hacia', 
      'Observaciones', 
      'Ing.', 
      'semblante', 
      'algunos'
    ];
    
    let textoResaltadoTesseract = textoOriginal;
    let textoResaltadoGemini = textoComparacion;
    
    // Resaltar en texto Tesseract (errores)
    erroresTesseract.forEach(palabra => {
      textoResaltadoTesseract = textoResaltadoTesseract.replace(
        new RegExp(palabra, 'g'), 
        `<span style="background-color: #ffcdd2; color: #c62828; padding: 0 2px; border-radius: 2px;">${palabra}</span>`
      );
    });
    
    // Resaltar en texto Gemini (correcciones)
    correccionesGemini.forEach(palabra => {
      textoResaltadoGemini = textoResaltadoGemini.replace(
        new RegExp(palabra, 'g'), 
        `<span style="background-color: #c8e6c9; color: #2e7d32; padding: 0 2px; border-radius: 2px;">${palabra}</span>`
      );
    });
    
    return {
      textoResaltadoTesseract,
      textoResaltadoGemini
    };
  };

  // Textos para la comparativa
  const textoTesseract = `• 
1 
lo.-S I T U A C I O N 
DATOS GEOGRAFICOS Y ESTADISTICOS 
Morelia está situada a los 19º42'12"05 de latitud boreal, 
a los 101 º01'10"05 de longitud oeste de Greenwich y a loa 
1 º 46' 45" de longitud occidental del meridiano de México. 11 > 
Asentada sobre una suave colina del antiguo Valle de 
Guayángareo, <2> que tiene la forma de una batea vuelta ha
cia abajo, se extiende sobre una superficie plana con declives 
a los cuatro puntos cardinales. 
Al Norte corre el Rfo Grande, cuyo afluente, el Rfo Chico, 
va de norte a sur y de éste rumbo, hacia el oriente de la 
ciudad. 
Morelia está rodeada· de las siguientes elevacion!!S: Al 
NORTE, las fértiles praderas ele Santiaguito; al SUR, la loma 
del pintoresco pueblo de Santa Maria de la. Asunción o de 
Los Altos; al ORIENTE, el cerro de Punhuato y la loma del 
ZaPote; y al PONIENTE, el gigantesco ceo-o de Quinceo de 
2,700 metros de altura aproximadamente sobre el nivel del 
mar. aacia el N. E. se encuentra una muralla natural forma
da por canteras, de las cuales se ha extraído el material para 
muchos de los edificios de la ciudad. 
SU ALTURA SOBRE EL NIVEL DEL MAR es de 1,940 
metros (5820 pies). 
Puede decirse que Morelia goza en lo general de un clima 
templado; pero sujeto a frecuentes cambios de temperatura 
debido a que su situación la expone a las inconstancias de las 
corrientes atmosféricas. 
LA POBLACION según censo de 1930, es de 40,000 ha
bitantes. 
(1) 
(2) 
Obsenactones del Sr. lng. Angel Anguiano en 1870. 
Guayángareo, significa loma de temblante aplastado, alguno■ lo 
traducen por "Loma Chata." 
lo 
MUSEO NACIONAL DE ARTE `;

  const textoGemini = `1o.—SITUACION

DATOS GEOGRAFICOS Y ESTADISTICOS

Morelia está situada a los 19°42'12"05 de latitud boreal, a los 101°01'10"05 de longitud oeste de Greenwich y a los 1°46'45" de longitud occidental del meridiano de México.(1)

Asentada sobre una suave colina del antiguo Valle de Guayángareo,(2) que tiene la forma de una batea vuelta hacia abajo, se extiende sobre una superficie plana con declives a los cuatro puntos cardinales.

Al Norte corre el Río Grande, cuyo afluente, el Río Chico, va de norte a sur y de este rumbo, hacia el oriente de la ciudad.

Morelia está rodeada de las siguientes elevaciones: Al NORTE, las fértiles praderas de Santiaguito; al SUR, la loma del pintoresco pueblo de Santa María de la Asunción o de Los Altos; al ORIENTE, el cerro de Punhuato y la loma del Zapote; y al PONIENTE, el gigantesco cerro de Quinceo de 2,700 metros de altura, aproximadamente sobre el nivel del mar. Hacia el N. E. se encuentra una muralla natural formada por canteras, de las cuales se ha extraído el material para muchos de los edificios de la ciudad.

SU ALTURA SOBRE EL NIVEL DEL MAR es de 1,940 metros (5820 pies).

Puede decirse que Morelia goza en lo general de un clima templado; pero sujeto a frecuentes cambios de temperatura debido a que su situación la expone a las inconstancias de las corrientes atmosféricas.

LA POBLACION según censo de 1930, es de 40,000 habitantes.

(1) Observaciones del Sr. Ing. Angel Anguiano en 1870.
(2) Guayángareo, significa loma de semblante aplastado, algunos lo traducen por "Loma Chata."`;

  // Obtener textos con diferencias resaltadas
  const { textoResaltadoTesseract, textoResaltadoGemini } = resaltarDiferencias(textoTesseract, textoGemini);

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

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      {/* Sección de Antecedentes */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <HistoryEduIcon />
            <Typography variant="h6">Antecedentes de OCR</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            En la versión original de BARPE, los libros ya habían sido procesados con una herramienta de OCR de código abierto, llamada Tesseract. A pesar de ello,esta herramienta presentaba resultados con caracteres extraños, palabras erróneas y símbolos sin relación alguna con los textos.
          </Typography>
          
          <Typography paragraph>
            Entre los principales problemas identificados en los textos procesados con Tesseract se encontraban:
          </Typography>
          
          <ul>
            <li>
              <Typography paragraph>
                <strong>Errores de reconocimiento de caracteres:</strong> Sustitución de letras por símbolos o números similares en forma.
              </Typography>
            </li>
            <li>
              <Typography paragraph>
                <strong>Pérdida de formato:</strong> Incapacidad para mantener la estructura original de columnas, párrafos y secciones.
              </Typography>
            </li>
            <li>
              <Typography paragraph>
                <strong>Inconsistencia en la calidad:</strong> Resultados variables dependiendo de la calidad de la imagen original.
              </Typography>
            </li>
            <li>
              <Typography paragraph>
                <strong>Dificultad con tipografías específicas:</strong> Problemas al procesar fuentes poco comunes o estilizadas.
              </Typography>
            </li>
          </ul>

          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<CompareArrowsIcon />}
            onClick={handleOpenModal}
            sx={{ mt: 2, mb: 2 }}
          >
            Ver Comparativa
          </Button>
        </Box>
      </Paper>

      {/* Modal de comparación mejorado */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="modal-comparativa"
        aria-describedby="modal-comparativa-descripcion"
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
            <Typography variant="h6" id="modal-comparativa">Comparativa de Resultados</Typography>
          </Stack>

          {/* Imagen del documento original */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              Documento Original:
            </Typography>
            <Card>
              <CardMedia
                component="img"
                image={imagenEjemplo}
                alt="Imagen del documento original"
                sx={{ 
                  height: 250, 
                  objectFit: 'contain',
                  cursor: 'zoom-in',
                  bgcolor: '#f5f5f5'
                }}
                onClick={handleOpenImageViewer}
              />
            </Card>
          </Box>

          <Typography paragraph id="modal-comparativa-descripcion">
            A continuación se muestra una comparativa entre un texto procesado con Tesseract y el mismo texto procesado con tecnología de Gemini. <strong>Las diferencias están resaltadas</strong> para facilitar la comparación:
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 2, bgcolor: '#fff8e1', height: '100%' }}>
                <Typography variant="h6" gutterBottom sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  color: '#e65100'
                }}>
                  Texto procesado con Tesseract
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Typography 
                  variant="body2" 
                  component="div" 
                  sx={{ 
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontFamily: 'monospace',
                    lineHeight: 1.6
                  }}
                  dangerouslySetInnerHTML={{ __html: textoResaltadoTesseract }}
                />
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper elevation={2} sx={{ p: 2, bgcolor: '#e8f5e9', height: '100%' }}>
                <Typography variant="h6" gutterBottom sx={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  color: '#2e7d32'
                }}>
                  Texto procesado con Gemini
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Typography 
                  variant="body2" 
                  component="div" 
                  sx={{ 
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontFamily: 'monospace',
                    lineHeight: 1.6
                  }}
                  dangerouslySetInnerHTML={{ __html: textoResaltadoGemini }}
                />
              </Paper>
            </Grid>
          </Grid>
          
          <Box sx={{ 
            mt: 3, 
            p: 2, 
            bgcolor: '#e3f2fd', 
            borderRadius: 2
          }}>
            <Typography>
              Como se observa en el ejemplo, el texto procesado con Tesseract contiene múltiples errores tipográficos, caracteres extraños y problemas de formato que dificultan su comprensión. En contraste, el texto procesado con tecnología de Gemini mantiene la integridad del contenido original y es completamente legible.
            </Typography>
            <Typography sx={{ mt: 1 }}>
              <strong>Algunas diferencias destacables:</strong>
            </Typography>
            <ul>
              <li>
                <Typography>
                  Caracteres especiales como "ñ", tildes y símbolos son interpretados incorrectamente por Tesseract.
                </Typography>
              </li>
              <li>
                <Typography>
                  Gemini mantiene la estructura de párrafos y formato del texto original.
                </Typography>
              </li>
              <li>
                <Typography>
                  Las palabras técnicas y nombres propios son reconocidos correctamente por Gemini.
                </Typography>
              </li>
            </ul>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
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
              Visor de Documento - Vista Ampliada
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
              alt="Documento original ampliado"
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

export default OcrCoreAntecedentes; 