import React, { useState } from 'react';
import { Box, Typography, Paper, Stack, List, ListItem, ListItemText, Link, Button, Modal, IconButton } from '@mui/material';
import ApiIcon from '@mui/icons-material/Api';
import StorageIcon from '@mui/icons-material/Storage';
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import PsychologyIcon from '@mui/icons-material/Psychology';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
import FindInPageIcon from '@mui/icons-material/FindInPage';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import LaunchIcon from '@mui/icons-material/Launch';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';

const MistraTuningPrompts = () => {
  // Estados para controlar los modales de los prompts
  const [openPromptModal1, setOpenPromptModal1] = useState(false);
  const [openPromptModal2, setOpenPromptModal2] = useState(false);
  const [openPromptModal3, setOpenPromptModal3] = useState(false);

  // Estilos para el modal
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

  // Contenido de los prompts
  const promptContent1 = `Genera un modal que cuando se de click aparexca el siguiente texto
Este es el OCR de una página de un libro:
"OCR generado por Mistral"

Por favor, reorganiza este texto en un único texto continuo coherente
Ordena los párrafos lógicamente para que tengan sentido, pero mantén todo como un texto fluido, que cada parrafo acomplete el anterior`;

  const promptContent2 = `Un modal que muestre el siguiente texto:
Aquí tienes el texto extraído mediante OCR de una página de un libro:
"OCR generado por Mistral"
Tu tarea es reorganizar este texto en un único texto continuo que tenga sentido. Presta especial atención a la secuencia lógica de los párrafos, asegurándote de que cada uno avance la idea del anterior y que la lectura sea fluida y natural.`;

  const promptContent3 = `Este es el OCR de una página de un libro:
"OCR procesado por Mistral"
Tienes la tarea de transcribir el texto de la página. Sigue estas instrucciones para asegurar una transcripción completa y precisa:

1. Tipo de texto: Se trata de un texto formal.

2. Estructura del texto:
   - Transcribe todos los párrafos sin omitir ninguno.
   - Divide el texto en párrafos bien estructurados.
   - Asegúrate de que las palabras estén completas, sin guiones divisorios. Por ejemplo:
     - Si el texto en la imagen muestra 'Juven-\\ncio', transcribe como 'Juvencio'.
     - Si el texto en la imagen muestra 'infor-\\nmación', transcribe como 'información'.
   - Si el texto está organizado en columnas, transcribe primero la columna de la izquierda, luego la siguiente columna y así sucesivamente.
3. Omisión de elementos irrelevantes:
   - Omite las marcas de agua visibles en la página.
   - No incluyas los números de página ni los índices.

4. Formato:
   - Asegúrate de que el texto esté codificado en formato UTF-8.
   - Sigue la estructura del texto como lo haría un humano, de izquierda a derecha.

5. Texto vacío: Si no encuentras texto, la salida debe ser vacía.

6. Naturalidad: Asegúrate de que la transcripción sea fluida y natural, como si la hubiera escrito una persona.

No incluyas ningún comentario adicional, solo el texto transcribido.`;

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Reporte de Fine Tunning y Resultados de Pruebas - Mistral
      </Typography>

      {/* Sección de Mistral Fine Tuning */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <PsychologyIcon />
            <Typography variant="h6">Evaluación de Mistral Fine Tuning</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se ha realizado un análisis exhaustivo sobre las capacidades de entrenamiento de los modelos Mistral 
            para determinar su viabilidad en el proyecto BARPE. Tras consultar la documentación oficial y fuentes 
            especializadas, se presenta el siguiente informe:
          </Typography>

          <Box sx={{ 
            bgcolor: '#f0f9ff', 
            borderLeft: '4px solid #3b82f6',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <List>
              <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  1. Modelos Disponibles para Fine Tuning
                </Typography>
                <Typography sx={{ ml: 2, mb: 1 }}>
                  Según el sistema de Mistral, los únicos modelos que permiten entrenamiento son:
                </Typography>
                <List sx={{ ml: 2 }}>
                  <ListItem>
                    <Typography>• Mistral 7B</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Mistral Small</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Codestral</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Mistral Nemo</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Mistral Large 2</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Mistral 3B</Typography>
                  </ListItem>
                </List>
              </ListItem>

              <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  2. Limitaciones para el Proyecto BARPE
                </Typography>
                <Box sx={{ ml: 2 }}>
                  <Typography paragraph>
                    Identificamos limitaciones importantes para el proyecto:
                  </Typography>
                  <List>
                    <ListItem>
                      <Typography>
                        ⚠️ <strong>Modelos OCR No Entrenables:</strong> Los modelos específicos de OCR requeridos (mistral-ocr-2503-completion) no están disponibles para entrenamiento personalizado.
                      </Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>
                        🔍 <strong>Confirmación Externa:</strong> Esta limitación ha sido verificada mediante consultas a Claude y Perplexity.
                      </Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>
                        📊 <strong>Implicaciones:</strong> No será posible ajustar el comportamiento del modelo OCR para optimizarlo específicamente para los documentos del proyecto BARPE.
                      </Typography>
                    </ListItem>
                  </List>
                </Box>
              </ListItem>
            </List>
          </Box>

          {/* Sección de Fuentes de Información */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <StorageIcon color="primary" />
              <Typography variant="h6">Fuentes de Información</Typography>
            </Stack>

            <Typography paragraph>
              Para confirmar estas limitaciones, se consultaron las siguientes fuentes autorizadas:
            </Typography>

            <Box sx={{ 
              bgcolor: '#f3f4f6',
              p: 2,
              borderRadius: 2,
              my: 2
            }}>
              <List>
                <ListItem>• Documentación oficial de Mistral</ListItem>
                <ListItem>• Consultas específicas a Claude sobre las capacidades de entrenamiento</ListItem>
                <ListItem>• Análisis detallado mediante Perplexity (<a href="https://www.perplexity.ai/search/se-pueden-realizar-entrenamien-zA4A18n3TrSyH_Rt8V9nwg#0" target="_blank" rel="noopener noreferrer">Ver consulta</a>)</ListItem>
              </List>
            </Box>

            <Typography variant="subtitle1" color="error" sx={{ mt: 2 }}>
              Nota Importante: Estas limitaciones son actuales y podrían cambiar en futuras actualizaciones de la plataforma Mistral.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Utilización de Prompts */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #2E7D32 0%, #4CAF50 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <FormatQuoteIcon />
            <Typography variant="h6">Utilización de Prompts para Mejora de OCR</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Durante la reunión de seguimiento pasada se mencionó que era posible utilizar prompts para estructurar 
            la respuesta del proceso de OCR de Mistral. Se replicó el código con el cual podría ser posible mejorar 
            los resultados y se realizaron pruebas con diferentes prompts utilizando las siguientes imágenes:
          </Typography>

          {/* Sección de Imágenes de Prueba */}
          <Box sx={{ mt: 2 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <InsertPhotoIcon color="primary" />
              <Typography variant="h6">Imágenes de Prueba</Typography>
            </Stack>

            <Box sx={{ 
              bgcolor: '#f5f5f5', 
              p: 2,
              borderRadius: 2,
              my: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 2
            }}>
              <Box>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  Página 1 - Imagen con contenido central
                </Typography>
                <Button 
                  variant="contained"
                  color="primary"
                  startIcon={<ImageIcon />}
                  endIcon={<LaunchIcon />}
                  href="https://drive.google.com/uc?export=view&id=1c624sZ4NmZBSfnX7Q3PjtUIWiZhDIOjF"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    mx: 'auto',
                    display: 'flex'
                  }}
                >
                  Ver imagen 1
                </Button>
              </Box>
              
              <Box>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  Página 2 - Imagen con contenido central
                </Typography>
                <Button 
                  variant="contained"
                  color="primary"
                  startIcon={<ImageIcon />}
                  endIcon={<LaunchIcon />}
                  href="https://drive.google.com/uc?export=view&id=1DBmUATiOUwnuAj_YxCAtEzi7QzYUUV-l"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    mx: 'auto',
                    display: 'flex'
                  }}
                >
                  Ver imagen 2
                </Button>
              </Box>
            </Box>
          </Box>

          {/* Sección de Prompts Probados */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <PsychologyIcon color="primary" />
              <Typography variant="h6">Prompts Probados</Typography>
            </Stack>

            <Box sx={{ 
              bgcolor: '#f0f9ff', 
              borderLeft: '4px solid #3b82f6',
              p: 2,
              borderRadius: '0 8px 8px 0',
              my: 2
            }}>
              <List>
                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Primer Prompt - Versión Básica
                  </Typography>
                  <Button
                    variant="outlined"
                    color="primary"
                    startIcon={<VisibilityIcon />}
                    onClick={() => setOpenPromptModal1(true)}
                    sx={{ 
                      mt: 1,
                      borderRadius: 2,
                      textTransform: 'none'
                    }}
                  >
                    Ver prompt
                  </Button>
                </ListItem>

                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Segundo Prompt - Mejorado por IA
                  </Typography>
                  <Button
                    variant="outlined"
                    color="primary"
                    startIcon={<VisibilityIcon />}
                    onClick={() => setOpenPromptModal2(true)}
                    sx={{ 
                      mt: 1,
                      borderRadius: 2,
                      textTransform: 'none'
                    }}
                  >
                    Ver prompt
                  </Button>
                </ListItem>

                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Tercer Prompt - Versión de API
                  </Typography>
                  <Button
                    variant="outlined"
                    color="primary"
                    startIcon={<VisibilityIcon />}
                    onClick={() => setOpenPromptModal3(true)}
                    sx={{ 
                      mt: 1,
                      borderRadius: 2,
                      textTransform: 'none'
                    }}
                  >
                    Ver prompt
                  </Button>
                </ListItem>
              </List>
            </Box>
          </Box>

          {/* Sección de Resultados */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <FindInPageIcon color="primary" />
              <Typography variant="h6">Resultados Obtenidos</Typography>
            </Stack>

            <Box sx={{ 
              bgcolor: '#fff8e1', 
              borderLeft: '4px solid #ffc107',
              p: 2,
              borderRadius: '0 8px 8px 0',
              my: 2
            }}>
              <List>
                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Resultados del Primer Prompt
                  </Typography>
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<FindInPageIcon />}
                    endIcon={<LaunchIcon />}
                    href="https://drive.google.com/drive/folders/1b9BU7W7bN3uAeMgDO7vfosctaM9mA1cQ?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ 
                      borderRadius: 2,
                      textTransform: 'none',
                      bgcolor: '#f59e0b',
                      '&:hover': {
                        bgcolor: '#d97706'
                      }
                    }}
                  >
                    Ver resultados
                  </Button>
                </ListItem>

                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Resultados del Segundo Prompt
                  </Typography>
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<FindInPageIcon />}
                    endIcon={<LaunchIcon />}
                    href="https://drive.google.com/drive/folders/1qA4uZJTEtbzQUUyUqMnfVFya9oFi_Mif?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ 
                      borderRadius: 2,
                      textTransform: 'none',
                      bgcolor: '#f59e0b',
                      '&:hover': {
                        bgcolor: '#d97706'
                      }
                    }}
                  >
                    Ver resultados
                  </Button>
                </ListItem>

                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Resultados del Tercer Prompt
                  </Typography>
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<FindInPageIcon />}
                    endIcon={<LaunchIcon />}
                    href="https://drive.google.com/drive/folders/1MmLTPTD4eN-Z5myYrL1ckKh-WKezXwy4?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ 
                      borderRadius: 2,
                      textTransform: 'none',
                      bgcolor: '#f59e0b',
                      '&:hover': {
                        bgcolor: '#d97706'
                      }
                    }}
                  >
                    Ver resultados
                  </Button>
                </ListItem>
              </List>
            </Box>

            <Typography paragraph sx={{ mt: 3 }}>
              Se puede apreciar que el prompt no aporta a la solución de ordenamiento del texto completo, ya que 
              persiste la misma posición de párrafos, lo cual afecta la lógica del contenido y puede llegar a 
              comprometer las búsquedas semánticas.
            </Typography>
          </Box>

          {/* Sección de Análisis */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <ApiIcon color="primary" />
              <Typography variant="h6">¿Por qué no funciona el prompt?</Typography>
            </Stack>

            <Box sx={{ 
              bgcolor: '#ffebee', 
              borderLeft: '4px solid #f44336',
              p: 2,
              borderRadius: '0 8px 8px 0',
              my: 2
            }}>
              <Typography paragraph>
                La posible razón de por qué no nos ayuda un prompt puede ser debido a la estructura del código utilizado:
              </Typography>

              <List>
                <ListItem>
                  <Typography>
                    • Se manda a procesar la imagen para OCR con el modelo especializado en OCR de Mistral.
                  </Typography>
                </ListItem>
                <ListItem>
                  <Typography>
                    • Posteriormente se invoca al asistente de chat de Mistral para solicitarle el reacomodo de texto.
                  </Typography>
                </ListItem>
              </List>

              <Typography paragraph sx={{ mt: 2 }}>
                Entonces, aunque se le comparta el OCR generado con Mistral al chat, este probablemente no contenga el 
                contexto suficiente para realizar el reacomodo adecuado. El modelo de chat recibe el texto ya procesado, 
                pero sin el contexto visual ni la estructura original del documento, lo que dificulta que pueda reorganizar 
                el contenido de manera lógica y coherente.
              </Typography>
            </Box>
          </Box>

          {/* Sección de Procesamiento PDF */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <PictureAsPdfIcon color="primary" />
              <Typography variant="h6">Procesamiento con archivos PDF en lugar de PNG</Typography>
            </Stack>

            <Typography paragraph>
              En esta ocasión se cambió el proceso, en lugar de adjuntar una imagen a la invocación de Mistral, 
              se le adjuntó el archivo PDF para comprobar que la situación persiste o cambia (aquí no se le llamó al chat).
            </Typography>

            <Box sx={{ 
              bgcolor: '#fff3e0', 
              borderLeft: '4px solid #ed6c02',
              p: 2,
              borderRadius: '0 8px 8px 0',
              my: 2
            }}>
              <Stack spacing={2}>
                <Typography variant="subtitle1" fontWeight="medium">
                  Resultados del procesamiento PDF
                </Typography>
                <Button
                  variant="contained"
                  color="warning"
                  startIcon={<PictureAsPdfIcon />}
                  endIcon={<LaunchIcon />}
                  href="https://drive.google.com/drive/folders/1wZ3itFzHSMGGhhycC6KhQoNSiLTBAzxc?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    alignSelf: 'flex-start'
                  }}
                >
                  Ver archivos PDF procesados
                </Button>
              </Stack>
            </Box>

            <Typography paragraph sx={{ mt: 2 }}>
              Como se puede observar, el acomodo del OCR en estas páginas no cambia.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Modales para mostrar los prompts */}
      {/* Modal para el primer prompt */}
      <Modal
        open={openPromptModal1}
        onClose={() => setOpenPromptModal1(false)}
        aria-labelledby="modal-prompt-1"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-prompt-1">
              Primer Prompt - Versión Básica
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPromptModal1(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography sx={{ whiteSpace: 'pre-line' }}>
              {promptContent1}
            </Typography>
          </Box>
        </Box>
      </Modal>

      {/* Modal para el segundo prompt */}
      <Modal
        open={openPromptModal2}
        onClose={() => setOpenPromptModal2(false)}
        aria-labelledby="modal-prompt-2"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-prompt-2">
              Segundo Prompt - Mejorado por IA
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPromptModal2(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography sx={{ whiteSpace: 'pre-line' }}>
              {promptContent2}
            </Typography>
          </Box>
        </Box>
      </Modal>

      {/* Modal para el tercer prompt */}
      <Modal
        open={openPromptModal3}
        onClose={() => setOpenPromptModal3(false)}
        aria-labelledby="modal-prompt-3"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-prompt-3">
              Tercer Prompt - Versión de API
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPromptModal3(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography sx={{ whiteSpace: 'pre-line' }}>
              {promptContent3}
            </Typography>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default MistraTuningPrompts;
