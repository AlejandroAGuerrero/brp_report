import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Modal, IconButton, Grid, CircularProgress, Tooltip, Link, Card, CardContent, Alert, AlertTitle } from '@mui/material';
import ErrorIcon from '@mui/icons-material/Error';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import PsychologyIcon from '@mui/icons-material/Psychology';
import BarChartIcon from '@mui/icons-material/BarChart';
import CloseIcon from '@mui/icons-material/Close';
import SchoolIcon from '@mui/icons-material/School';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import ImageIcon from '@mui/icons-material/Image';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte12MAY25 = () => {
  // Estados para controlar los modales
  const [openErrorModal, setOpenErrorModal] = useState(false);
  const [openGCSCostosModal, setOpenGCSCostosModal] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  // Estilos para los modales
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80%',
    maxWidth: 700,
    maxHeight: '80vh',
    bgcolor: 'background.paper',
    borderRadius: 2,
    boxShadow: 24,
    p: 0,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  };

  const modalContentStyle = {
    p: 3,
    overflowY: 'auto'
  };

  const modalHeaderStyle = {
    p: 2,
    background: 'linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%)',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  // Ejemplo de código para mostrar en el modal
  const errorCodeExample = `# Verificar si el error es por contenido prohibido o respuesta inválida
elif "PROHIBITED_CONTENT" in str(e) or ("candidates" in str(e) and "empty" in str(e)) or "response.text quick accessor requires" in str(e) or ("finish_reason" in str(e) and "is 8" in str(e)):
    logger.warning(f"Detectado contenido prohibido o respuesta inválida en página {id_pagina}, intentando con Mistral")
    
    # Importar MistralService aquí para evitar importaciones circulares
    from services.mistral_service import MistralService
    
    # Intento con Mistral como alternativa
    try:
        # Usar modelo mistral-ocr-latest directamente para OCR
        resultado_mistral = await MistralService.realizar_ocr_imagen_con_ocr_model(
            id_pagina, ruta_imagen
        )
        return resultado_mistral
    except Exception as mistral_error:
        logger.error(f"Error al realizar OCR con Mistral en página {id_pagina}: {mistral_error}")
        return False

return False`;

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Informe de Mejoras en Procesamiento OCR y Avances en Entrenamiento
      </Typography>

      {/* Sección de Errores en el Procesamiento de OCR */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #EF5350 0%, #E57373 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ErrorIcon />
            <Typography variant="h6">Errores en el Procesamiento OCR con Gemini</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Durante el procesamiento de libros, se identificaron errores en 6 de ellos, específicamente durante 
            el procesamiento de OCR que realiza Gemini. El error reportado es el siguiente:
          </Typography>

          <Alert severity="error" sx={{ mb: 3, fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
            Invalid operation: The `response.parts` quick accessor requires a single candidate, but but `response.candidates` is empty.
            This appears to be caused by a blocked prompt, see `response.prompt_feedback`: block_reason: PROHIBITED_CONTENT
          </Alert>

          <Typography paragraph>
            Este error indica que Gemini no puede procesar contenido que considera prohibido. Se presentó comúnmente 
            en páginas con desnudos, como representaciones de Adán y Eva en textos religiosos o históricos.
          </Typography>

          <Box sx={{ 
            bgcolor: '#f0f7ff', 
            borderLeft: '4px solid #4070F4',
            p: 2,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Solución Implementada
            </Typography>
            <Typography paragraph sx={{ mt: 1 }}>
              Se realizaron modificaciones en el código del procesamiento de libros, agregando condiciones para que cuando
              se detecte el error con la frase 'PROHIBITED_CONTENT', el proceso se redirija automáticamente a Mistral
              para la transcripción del texto.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              color="error"
              startIcon={<CodeIcon />}
              onClick={() => setOpenErrorModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5
              }}
            >
              Ver código modificado
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Mejoras en el Procesamiento con Mistral */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #7E57C2 0%, #9575CD 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <PsychologyIcon />
            <Typography variant="h6">Mejoras en el Procesamiento con Mistral</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Además de implementar Mistral como alternativa para el procesamiento de contenido rechazado por Gemini,
            se realizaron mejoras adicionales a la función de procesamiento de Mistral.
          </Typography>

          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ bgcolor: '#f5f0ff', borderRadius: 2, p: 3 }}>
                <Stack spacing={2}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    Problema Identificado
                  </Typography>
                  <Typography variant="body2">
                    Mistral incluía en la transcripción referencias a imágenes en formato Markdown, como:
                  </Typography>
                  <Box sx={{ 
                    bgcolor: '#ede7f6', 
                    p: 2, 
                    borderRadius: 1, 
                    fontFamily: 'monospace', 
                    fontSize: '0.875rem' 
                  }}>
                    ![img-0.jpeg](img-0.jpeg)
                  </Box>
                  <Typography variant="body2">
                    Esto interfería con la calidad de la transcripción, añadiendo texto que no formaba parte del contenido original.
                  </Typography>
                </Stack>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ bgcolor: '#e8f5e9', borderRadius: 2, p: 3 }}>
                <Stack spacing={2}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    Solución Implementada
                  </Typography>
                  <Typography variant="body2">
                    Se agregó a la función de procesamiento de Mistral una operación adicional que elimina del texto generado
                    la lógica modal de imágenes, mediante expresiones regulares.
                  </Typography>
                  <Box sx={{ 
                    bgcolor: '#c8e6c9', 
                    p: 2, 
                    borderRadius: 1, 
                    fontFamily: 'monospace', 
                    fontSize: '0.875rem' 
                  }}>
                    re.sub(r'!\[img-\d+\.jpeg\]\(img-\d+\.jpeg\)', '', texto)
                  </Box>
                  <Typography variant="body2">
                    De esta manera se garantiza obtener solamente la transcripción del texto sin elementos adicionales.
                  </Typography>
                </Stack>
              </Box>
            </Grid>
          </Grid>

          <Alert severity="success" sx={{ mt: 3 }}>
            <AlertTitle>Resultado</AlertTitle>
            Las mejoras implementadas permiten obtener transcripciones más limpias, eliminando automáticamente los elementos que no forman parte del texto original en la imagen.
          </Alert>
        </Box>
      </Paper>

      {/* Sección de Entrenamiento con Vertex AI */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #26A69A 0%, #4DB6AC 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SchoolIcon />
            <Typography variant="h6">Avances en Entrenamiento con Vertex AI</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Durante la semana se investigó cómo realizar entrenamientos de Gemini mediante Vertex AI, ya que desde Google AI Studio
            esta función ya no está disponible. El proceso requiere almacenar las imágenes en Google Cloud Storage.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <StorageIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="h6">Almacenamiento en GCS</Typography>
                  </Box>
                  <Typography variant="body2" paragraph>
                    Se ha implementado un bucket en Google Cloud Storage que actualmente contiene las imágenes utilizadas anteriormente en el entrenamiento de OpenAI.
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Características del Bucket:
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#26A69A' }}></Box>
                      <Typography variant="body2">Tamaño: 375 MB (0.375 GB)</Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#26A69A' }}></Box>
                      <Typography variant="body2">Recuperación de datos gratuita</Typography>
                    </Stack>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <AttachMoneyIcon color="primary" sx={{ mr: 1 }} />
                    <Typography variant="h6">Costos Estimados</Typography>
                  </Box>
                  <Typography variant="body2" paragraph>
                    Google Cloud clasifica las operaciones en dos tipos con diferentes costos:
                  </Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<ContentCopyIcon />}
                    onClick={() => setOpenGCSCostosModal(true)}
                    sx={{ mb: 2 }}
                  >
                    Ver detalles de costos
                  </Button>
                  <Typography variant="subtitle2" gutterBottom sx={{ color: '#2E7D32' }}>
                    Estimación mensual:
                  </Typography>
                  <Typography variant="body2">
                    $0.02 USD o $0.30 MXN (según la estimación de Google Storage)
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: '#e0f2f1', 
            borderLeft: '4px solid #26A69A',
            p: 2,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Próximos Pasos
            </Typography>
            <Typography paragraph sx={{ mt: 1 }}>
              • Configuración del entorno de entrenamiento en Vertex AI.
            </Typography>
            <Typography paragraph>
              • Desarrollo de la API para la integración con el modelo entrenado.
            </Typography>
            <Typography paragraph>
              • Pruebas comparativas entre el nuevo modelo y los actuales.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Modal para el código de errores */}
      <Modal
        open={openErrorModal}
        onClose={() => setOpenErrorModal(false)}
        aria-labelledby="modal-error-code"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-error-code">
              Código Modificado para Manejo de Errores
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenErrorModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Código para detectar errores de contenido prohibido:
            </Typography>
            <Box sx={{ 
              bgcolor: '#f5f5f5', 
              p: 2, 
              borderRadius: 1, 
              fontFamily: 'monospace', 
              fontSize: '0.875rem',
              whiteSpace: 'pre-wrap', 
              overflow: 'auto'
            }}>
              {errorCodeExample}
            </Box>
            
            <Typography variant="subtitle2" sx={{ mt: 3, color: 'text.secondary' }}>
              Estas modificaciones permiten un flujo continuo de procesamiento, redirigiendo automáticamente a Mistral cuando 
              Gemini rechaza el contenido por tratarse de material que considera prohibido.
            </Typography>
          </Box>
        </Box>
      </Modal>

      {/* Modal para los costos de GCS */}
      <Modal
        open={openGCSCostosModal}
        onClose={() => setOpenGCSCostosModal(false)}
        aria-labelledby="modal-gcs-costos"
      >
        <Box sx={modalStyle}>
          <Box sx={{...modalHeaderStyle, background: 'linear-gradient(90deg, #26A69A 0%, #4DB6AC 100%)'}}>
            <Typography variant="h6" id="modal-gcs-costos">
              Detalles de Costos de Google Cloud Storage
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenGCSCostosModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              Clasificación de Operaciones en Google Cloud Storage
            </Typography>
            
            <Typography variant="subtitle2" sx={{ mt: 3 }}>
              Clase A (MX$0.0976 por cada 1,000 operaciones):
            </Typography>
            <Box component="ul" sx={{ pl: 4 }}>
              <Box component="li"><Typography>Subir objetos</Typography></Box>
              <Box component="li"><Typography>Eliminar objetos</Typography></Box>
              <Box component="li"><Typography>Crear o actualizar buckets</Typography></Box>
              <Box component="li"><Typography>Copiar o mover objetos</Typography></Box>
            </Box>
            
            <Typography variant="subtitle2" sx={{ mt: 3 }}>
              Clase B (MX$0.0078 por cada 1,000 operaciones):
            </Typography>
            <Box component="ul" sx={{ pl: 4 }}>
              <Box component="li"><Typography>Descargar objetos</Typography></Box>
              <Box component="li"><Typography>Obtener metadatos</Typography></Box>
              <Box component="li"><Typography>Listar buckets</Typography></Box>
            </Box>
            
            <Box sx={{ 
              bgcolor: '#e0f2f1', 
              p: 2, 
              borderRadius: 2, 
              mt: 3 
            }}>
              <Typography variant="subtitle2" fontWeight="bold">
                Estimación de costos mensual:
              </Typography>
              <Typography paragraph sx={{ mt: 1 }}>
                Con un estimado de 1,000 operaciones de cada tipo al mes, más el almacenamiento de 375 MB de imágenes, 
                el costo aproximado sería de $0.02 USD o $0.30 MXN mensuales.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Nota: La recuperación de datos desde el bucket es gratuita, por lo que la visualización de imágenes 
                no implica costos adicionales.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte12MAY25;
