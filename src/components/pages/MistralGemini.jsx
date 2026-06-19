import React, { useState } from 'react';
import { Box, Typography, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Modal, IconButton, Grid, CircularProgress } from '@mui/material';
import ApiIcon from '@mui/icons-material/Api';
import StorageIcon from '@mui/icons-material/Storage';
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import PsychologyIcon from '@mui/icons-material/Psychology';
import BarChartIcon from '@mui/icons-material/BarChart';
import DataUsageIcon from '@mui/icons-material/DataUsage';
import CompareIcon from '@mui/icons-material/Compare';
import CloseIcon from '@mui/icons-material/Close';
import TableChartIcon from '@mui/icons-material/TableChart';
import LaunchIcon from '@mui/icons-material/Launch';

const MistralGemini = () => {
  // Estados para controlar los modales
  const [openMistralModal, setOpenMistralModal] = useState(false);
  const [openGeminiModal, setOpenGeminiModal] = useState(false);

  // Datos de las tablas
  const mistralData = [
    { pagina: 1, funciona: 1 }, { pagina: 2, funciona: 1 }, { pagina: 3, funciona: 0 }, { pagina: 4, funciona: 1 }, { pagina: 5, funciona: 1 },
    { pagina: 6, funciona: 0 }, { pagina: 7, funciona: 0 }, { pagina: 8, funciona: 0 }, { pagina: 9, funciona: 0 }, { pagina: 10, funciona: 0 },
    { pagina: 11, funciona: 0 }, { pagina: 12, funciona: 0 }, { pagina: 13, funciona: 0 }, { pagina: 14, funciona: 0 }, { pagina: 15, funciona: 0 },
    { pagina: 16, funciona: 1 }, { pagina: 17, funciona: 0 }, { pagina: 18, funciona: 0 }, { pagina: 19, funciona: 0 }, { pagina: 20, funciona: 0 },
    { pagina: 21, funciona: 0 }, { pagina: 22, funciona: 0 }, { pagina: 23, funciona: 0 }, { pagina: 24, funciona: 0 }, { pagina: 25, funciona: 0 },
    { pagina: 26, funciona: 0 }, { pagina: 27, funciona: 1 }, { pagina: 28, funciona: 1 }, { pagina: 29, funciona: 1 }, { pagina: 30, funciona: 0 },
    { pagina: 31, funciona: 1 }, { pagina: 32, funciona: 1 }, { pagina: 33, funciona: 1 }, { pagina: 34, funciona: 1 }, { pagina: 35, funciona: 1 },
    { pagina: 36, funciona: 1 }, { pagina: 37, funciona: 1 }, { pagina: 38, funciona: 1 }, { pagina: 39, funciona: 1 }, { pagina: 40, funciona: 1 },
    { pagina: 41, funciona: 0 }, { pagina: 42, funciona: 0 }, { pagina: 43, funciona: 0 }, { pagina: 44, funciona: 0 }, { pagina: 45, funciona: 0 },
    { pagina: 46, funciona: 0 }, { pagina: 47, funciona: 0 }, { pagina: 48, funciona: 0 }, { pagina: 49, funciona: 0 }, { pagina: 50, funciona: 0 },
    { pagina: 51, funciona: 1 }, { pagina: 52, funciona: 1 }, { pagina: 53, funciona: 1 }, { pagina: 54, funciona: 1 }, { pagina: 55, funciona: 1 },
    { pagina: 56, funciona: 1 }, { pagina: 57, funciona: 1 }, { pagina: 58, funciona: 1 }, { pagina: 59, funciona: 1 }, { pagina: 60, funciona: 1 },
    { pagina: 61, funciona: 1 }, { pagina: 62, funciona: 1 }, { pagina: 63, funciona: 1 }, { pagina: 64, funciona: 1 }, { pagina: 65, funciona: 0 },
    { pagina: 66, funciona: 1 }, { pagina: 67, funciona: 1 }, { pagina: 68, funciona: 1 }, { pagina: 69, funciona: 1 }, { pagina: 70, funciona: 1 },
    { pagina: 71, funciona: 1 }, { pagina: 72, funciona: 1 }, { pagina: 73, funciona: 1 }, { pagina: 74, funciona: 1 }, { pagina: 75, funciona: 1 },
    { pagina: 76, funciona: 1 }, { pagina: 77, funciona: 1 }, { pagina: 78, funciona: 1 }, { pagina: 79, funciona: 1 }, { pagina: 80, funciona: 1 },
    { pagina: 81, funciona: 1 }, { pagina: 82, funciona: 1 }, { pagina: 83, funciona: 1 }, { pagina: 84, funciona: 1 }, { pagina: 85, funciona: 1 },
    { pagina: 86, funciona: 1 }, { pagina: 87, funciona: 1 }, { pagina: 88, funciona: 1 }, { pagina: 89, funciona: 1 }, { pagina: 90, funciona: 1 },
    { pagina: 91, funciona: 1 }, { pagina: 92, funciona: 1 }, { pagina: 93, funciona: 1 }, { pagina: 94, funciona: 1 }, { pagina: 95, funciona: 1 },
    { pagina: 96, funciona: 0 }, { pagina: 97, funciona: 1 }, { pagina: 98, funciona: 0 }, { pagina: 99, funciona: 0 }, { pagina: 100, funciona: 0 }
  ];

  const geminiData = [
    { pagina: 1, funciona: 1 }, { pagina: 2, funciona: 0 }, { pagina: 3, funciona: 1 }, { pagina: 4, funciona: 0 }, { pagina: 5, funciona: 0 },
    { pagina: 6, funciona: 1 }, { pagina: 7, funciona: 0 }, { pagina: 8, funciona: 0 }, { pagina: 9, funciona: 0 }, { pagina: 10, funciona: 0 },
    { pagina: 11, funciona: 0 }, { pagina: 12, funciona: 1 }, { pagina: 13, funciona: 0 }, { pagina: 14, funciona: 0 }, { pagina: 15, funciona: 0 },
    { pagina: 16, funciona: 0 }, { pagina: 17, funciona: 0 }, { pagina: 18, funciona: 1 }, { pagina: 19, funciona: 0 }, { pagina: 20, funciona: 0 },
    { pagina: 21, funciona: 1 }, { pagina: 22, funciona: 0 }, { pagina: 23, funciona: 0 }, { pagina: 24, funciona: 0 }, { pagina: 25, funciona: 0 },
    { pagina: 26, funciona: 0 }, { pagina: 27, funciona: 1 }, { pagina: 28, funciona: 1 }, { pagina: 29, funciona: 1 }, { pagina: 30, funciona: 1 },
    { pagina: 31, funciona: 1 }, { pagina: 32, funciona: 1 }, { pagina: 33, funciona: 1 }, { pagina: 34, funciona: 1 }, { pagina: 35, funciona: 1 },
    { pagina: 36, funciona: 1 }, { pagina: 37, funciona: 1 }, { pagina: 38, funciona: 1 }, { pagina: 39, funciona: 1 }, { pagina: 40, funciona: 1 },
    { pagina: 41, funciona: 0 }, { pagina: 42, funciona: 1 }, { pagina: 43, funciona: 0 }, { pagina: 44, funciona: 0 }, { pagina: 45, funciona: 0 },
    { pagina: 46, funciona: 1 }, { pagina: 47, funciona: 0 }, { pagina: 48, funciona: 0 }, { pagina: 49, funciona: 0 }, { pagina: 50, funciona: 1 },
    { pagina: 51, funciona: 1 }, { pagina: 52, funciona: 1 }, { pagina: 53, funciona: 1 }, { pagina: 54, funciona: 1 }, { pagina: 55, funciona: 1 },
    { pagina: 56, funciona: 1 }, { pagina: 57, funciona: 1 }, { pagina: 58, funciona: 1 }, { pagina: 59, funciona: 1 }, { pagina: 60, funciona: 1 },
    { pagina: 61, funciona: 0 }, { pagina: 62, funciona: 1 }, { pagina: 63, funciona: 1 }, { pagina: 64, funciona: 1 }, { pagina: 65, funciona: 1 },
    { pagina: 66, funciona: 1 }, { pagina: 67, funciona: 1 }, { pagina: 68, funciona: 1 }, { pagina: 69, funciona: 1 }, { pagina: 70, funciona: 1 },
    { pagina: 71, funciona: 1 }, { pagina: 72, funciona: 1 }, { pagina: 73, funciona: 1 }, { pagina: 74, funciona: 1 }, { pagina: 75, funciona: 1 },
    { pagina: 76, funciona: 1 }, { pagina: 77, funciona: 1 }, { pagina: 78, funciona: 0 }, { pagina: 79, funciona: 1 }, { pagina: 80, funciona: 1 },
    { pagina: 81, funciona: 1 }, { pagina: 82, funciona: 1 }, { pagina: 83, funciona: 1 }, { pagina: 84, funciona: 1 }, { pagina: 85, funciona: 1 },
    { pagina: 86, funciona: 1 }, { pagina: 87, funciona: 1 }, { pagina: 88, funciona: 1 }, { pagina: 89, funciona: 1 }, { pagina: 90, funciona: 1 },
    { pagina: 91, funciona: 1 }, { pagina: 92, funciona: 1 }, { pagina: 93, funciona: 1 }, { pagina: 94, funciona: 0 }, { pagina: 95, funciona: 0 },
    { pagina: 96, funciona: 0 }, { pagina: 97, funciona: 1 }, { pagina: 98, funciona: 0 }, { pagina: 99, funciona: 0 }, { pagina: 100, funciona: 0 }
  ];

  // Calcular los porcentajes
  const mistralSuccessCount = mistralData.filter(item => item.funciona === 1).length;
  const mistralPercentage = 63; // Proporcionado por el usuario
  
  const geminiSuccessCount = geminiData.filter(item => item.funciona === 1).length;
  const geminiPercentage = 65; // Proporcionado por el usuario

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

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Comparativa de Reconocimiento OCR: Mistral vs Gemini
      </Typography>

      {/* Sección de Resumen de Comparativa */}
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
            <CompareIcon />
            <Typography variant="h6">Análisis Comparativo de Modelos OCR</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se ha realizado un análisis exhaustivo sobre la efectividad de dos modelos de reconocimiento óptico de caracteres (OCR)
            para determinar cuál ofrece mejores resultados en el procesamiento de documentos del proyecto BARPE.
            A continuación se presenta el resumen de los hallazgos:
          </Typography>

          <Box sx={{ 
            bgcolor: '#f0f9ff', 
            borderLeft: '4px solid #3b82f6',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#1e40af' }}>
                    Mistral OCR (mistral-ocr-2503-completion)
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', my: 2 }}>
                    <CircularProgress variant="determinate" value={mistralPercentage} size={120} thickness={5} sx={{ color: '#3b82f6' }} />
                    <Box
                      sx={{
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                        position: 'absolute',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="h4" component="div" sx={{ color: '#3b82f6' }}>
                        {mistralPercentage}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body1">
                    {mistralSuccessCount} de 100 páginas procesadas correctamente
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#047857' }}>
                    Gemini Flash 1.5
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', my: 2 }}>
                    <CircularProgress variant="determinate" value={geminiPercentage} size={120} thickness={5} sx={{ color: '#10b981' }} />
                    <Box
                      sx={{
                        top: 0,
                        left: 0,
                        bottom: 0,
                        right: 0,
                        position: 'absolute',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography variant="h4" component="div" sx={{ color: '#10b981' }}>
                        {geminiPercentage}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="body1">
                    {geminiSuccessCount} de 100 páginas procesadas correctamente
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Typography paragraph sx={{ mt: 3 }}>
            Ambos modelos fueron evaluados utilizando un conjunto de 100 páginas de documentos relevantes para el proyecto BARPE.
            Los resultados indican que Gemini Flash 1.5 tiene una ligera ventaja en términos de precisión de reconocimiento,
            con un 65% de efectividad frente al 63% de Mistral OCR.{' '}
            <Button
              variant="text"
              color="primary"
              endIcon={<LaunchIcon />}
              href="https://drive.google.com/drive/folders/19X8PT1wHCLtOfRudikV9ZO5eJgpcSQpq?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ 
                textTransform: 'none',
                fontWeight: 'medium',
                p: 0,
                minWidth: 'auto',
                verticalAlign: 'baseline',
                '&:hover': {
                  background: 'transparent',
                  textDecoration: 'underline'
                }
              }}
            >
              Ver páginas de prueba
            </Button>
          </Typography>
          
          <Box sx={{ 
            bgcolor: '#f0fff4', 
            borderLeft: '4px solid #10b981',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <Typography variant="subtitle1" fontWeight="medium">
              Conclusión Preliminar
            </Typography>
            <Typography paragraph sx={{ mt: 1 }}>
              Aunque Gemini Flash 1.5 presenta un porcentaje ligeramente superior de efectividad,
              ambos modelos se mantienen prácticamente en el misma area de oportunidad. La diferencia del 2% podría no ser
              estadísticamente significativa para determinar una clara superioridad.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Datos Detallados */}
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
            <DataUsageIcon />
            <Typography variant="h6">Datos Detallados por Modelo</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            A continuación se presenta el desglose detallado de los resultados obtenidos por cada modelo.
            Se analizaron 100 páginas, indicando con '1' las páginas donde el procesamiento fue exitoso y
            con '0' las páginas donde se presentaron errores o el reconocimiento fue deficiente.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: 'center', mb: 2 }}>
                <Box sx={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  bgcolor: '#e6f2ff', 
                  p: 1.5, 
                  borderRadius: 2,
                  mb: 2
                }}>
                  <PsychologyIcon sx={{ color: '#3b82f6', mr: 1 }} />
                  <Typography variant="h6" sx={{ color: '#3b82f6' }}>
                    Mistral OCR
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<TableChartIcon />}
                  onClick={() => setOpenMistralModal(true)}
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    m: 1
                  }}
                >
                  Ver tabla completa
                </Button>
              </Box>
              
              <Box sx={{ 
                bgcolor: '#f0f9ff', 
                p: 2,
                borderRadius: 2,
                my: 2
              }}>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  Resumen de Mistral OCR
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography>Páginas procesadas correctamente:</Typography>
                    <Typography fontWeight="medium">{mistralSuccessCount}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography>Páginas con errores:</Typography>
                    <Typography fontWeight="medium">{100 - mistralSuccessCount}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography>Porcentaje de efectividad:</Typography>
                    <Typography fontWeight="medium" color="primary">{mistralPercentage}%</Typography>
                  </Stack>
                </Box>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: 'center', mb: 2 }}>
                <Box sx={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  bgcolor: '#ecfdf5', 
                  p: 1.5, 
                  borderRadius: 2,
                  mb: 2
                }}>
                  <ApiIcon sx={{ color: '#10b981', mr: 1 }} />
                  <Typography variant="h6" sx={{ color: '#10b981' }}>
                    Gemini Flash 1.5
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<TableChartIcon />}
                  onClick={() => setOpenGeminiModal(true)}
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    m: 1
                  }}
                >
                  Ver tabla completa
                </Button>
              </Box>
              
              <Box sx={{ 
                bgcolor: '#ecfdf5', 
                p: 2,
                borderRadius: 2,
                my: 2
              }}>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  Resumen de Gemini Flash 1.5
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography>Páginas procesadas correctamente:</Typography>
                    <Typography fontWeight="medium">{geminiSuccessCount}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography>Páginas con errores:</Typography>
                    <Typography fontWeight="medium">{100 - geminiSuccessCount}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography>Porcentaje de efectividad:</Typography>
                    <Typography fontWeight="medium" color="success.dark">{geminiPercentage}%</Typography>
                  </Stack>
                </Box>
              </Box>
            </Grid>
          </Grid>

          {/* Sección de Análisis de Resultados */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <BarChartIcon color="primary" />
              <Typography variant="h6">Análisis de Resultados</Typography>
            </Stack>

            <Box sx={{ 
              bgcolor: '#fff8e1', 
              borderLeft: '4px solid #ffc107',
              p: 2,
              borderRadius: '0 8px 8px 0',
              my: 2
            }}>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Patrones Observados
              </Typography>
              <Typography paragraph>
                • Ambos modelos muestran mejor rendimiento en páginas con texto claro, de la misma manera se desempeñan correctamente en estructuras de 3 y 2 columnas. Sien aprox. 70 paginas con estas caracteristicas, los modelos logran transcribir correctamente un rango 57 a 60 paginas perfectamente.
              </Typography>
              <Typography paragraph>
                • Sin embargo las páginas con imagen centralizada en ambos modelos tiende a a persistir el error del orden de la estructura.
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: '#f3f4f6', 
              p: 2,
              borderRadius: 2,
              mt: 3
            }}>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Recomendaciones
              </Typography>
              <Typography paragraph>
                Basado en el análisis realizado, se recomienda:
              </Typography>
              <Typography paragraph>
                1. Aprovechar la posibilidad de entrenamiento de Gemini Flash 1.5 para mejorar su rendimiento en este tipo de tareas.
              </Typography>
              <Typography paragraph>
                2. Continuar monitoreando el lanzamiento de nuevas versiones de ambas tecnologias.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Modal para la tabla de Mistral */}
      <Modal
        open={openMistralModal}
        onClose={() => setOpenMistralModal(false)}
        aria-labelledby="modal-mistral-data"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-mistral-data">
              Datos Completos - Mistral OCR
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenMistralModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>Página</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Estado</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mistralData.map((row) => (
                    <TableRow key={row.pagina} sx={{ '&:nth-of-type(odd)': { bgcolor: 'rgba(0, 0, 0, 0.03)' } }}>
                      <TableCell>{row.pagina}</TableCell>
                      <TableCell>
                        {row.funciona === 1 ? (
                          <Box sx={{ color: 'success.main', display: 'flex', alignItems: 'center' }}>
                            <CloudDoneIcon fontSize="small" sx={{ mr: 0.5 }} />
                            Correcto
                          </Box>
                        ) : (
                          <Box sx={{ color: 'error.main' }}>Error</Box>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Modal>

      {/* Modal para la tabla de Gemini */}
      <Modal
        open={openGeminiModal}
        onClose={() => setOpenGeminiModal(false)}
        aria-labelledby="modal-gemini-data"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-gemini-data">
              Datos Completos - Gemini Flash 1.5
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenGeminiModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>Página</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Estado</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {geminiData.map((row) => (
                    <TableRow key={row.pagina} sx={{ '&:nth-of-type(odd)': { bgcolor: 'rgba(0, 0, 0, 0.03)' } }}>
                      <TableCell>{row.pagina}</TableCell>
                      <TableCell>
                        {row.funciona === 1 ? (
                          <Box sx={{ color: 'success.main', display: 'flex', alignItems: 'center' }}>
                            <CloudDoneIcon fontSize="small" sx={{ mr: 0.5 }} />
                            Correcto
                          </Box>
                        ) : (
                          <Box sx={{ color: 'error.main' }}>Error</Box>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default MistralGemini;
