import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Button, Modal, IconButton, Grid, CircularProgress, Tooltip, Link } from '@mui/material';
import PsychologyIcon from '@mui/icons-material/Psychology';
import ImageIcon from '@mui/icons-material/Image';
import CloseIcon from '@mui/icons-material/Close';
import LaunchIcon from '@mui/icons-material/Launch';
import DescriptionIcon from '@mui/icons-material/Description';
import SchoolIcon from '@mui/icons-material/School';
import ErrorIcon from '@mui/icons-material/Error';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import CompareIcon from '@mui/icons-material/Compare';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte23MAY25 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openResultadosModal, setOpenResultadosModal] = useState(false);
  const [openErroresModal, setOpenErroresModal] = useState(false);
  const [openMarcasAguaModal, setOpenMarcasAguaModal] = useState(false);

  // Datos del entrenamiento
  const totalPaginas = 76;
  const aciertos = 53;
  const efectividad = 69.73;
  const paginasMarcasAgua = 36;
  const erroresMarcasAgua = 8;
  const efectividadMarcasAgua = ((paginasMarcasAgua - erroresMarcasAgua) / paginasMarcasAgua * 100).toFixed(2);

  // Enlaces de recursos
  const carpetaImagenes = "https://drive.google.com/drive/folders/1j2dF-DZ_LzKmUaD9gQjBXaeMrLelNShc?usp=drive_link";
  const excelEntrenamiento = "https://docs.google.com/spreadsheets/d/1OPkfC5pTu3N-jjz_WJmYaWkLpNh2ZBXh3Tf3xvgB6Mg/edit?usp=sharing";

  // Estilos para los modales
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80%',
    maxWidth: 700,
    maxHeight: '80vh',
    bgcolor: darkMode === 1 ? '#1a1a1a' : 'background.paper',
    color: darkMode === 1 ? 'white' : 'inherit',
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
      bgcolor: darkMode === 1 ? '#121212' : 'inherit',
      minHeight: '100vh'
    }}>
      <ScrollToTop />
      <Typography 
        variant="h4" 
        component="h1" 
        gutterBottom 
        sx={{ 
          color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
          textAlign: 'center',
          mb: 4
        }}
      >
        Reporte de Efectividad del Modelo Entrenado
      </Typography>

      {/* Sección de Resumen Principal */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
            ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
            : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <PsychologyIcon />
            <Typography variant="h6">Resultados del Entrenamiento</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Se procesaron {totalPaginas} páginas con imágenes**, el modelo entrenado logró una **efectividad de {efectividad}%**, 
            teniendo **{aciertos} aciertos de {totalPaginas}**.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                  <CircularProgress
                    variant="determinate"
                    value={efectividad}
                    size={100}
                    thickness={4}
                    sx={{ color: darkMode === 1 ? '#60a5fa' : '#3b82f6' }}
                  />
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
                    <Typography 
                      variant="h4" 
                      component="div" 
                      sx={{ color: darkMode === 1 ? '#60a5fa' : '#3b82f6' }}
                    >
                      {efectividad}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    mt: 1,
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                >
                  Efectividad General
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h2" 
                  component="div" 
                  sx={{ color: darkMode === 1 ? '#4ade80' : '#26A69A' }}
                >
                  {aciertos}
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                >
                  Aciertos
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h2" 
                  component="div" 
                  sx={{ color: darkMode === 1 ? '#fb923c' : '#F57C00' }}
                >
                  {totalPaginas}
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                >
                  Total Procesadas
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#0f3460' : '#f0f7ff', 
            borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #4070F4',
            p: 2,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="medium" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Hallazgo Principal
            </Typography>
            <Typography 
              sx={{ 
                color: darkMode === 1 ? '#b0b0b0' : 'inherit'
              }}
            >
              El modelo muestra un rendimiento sólido con una efectividad del {efectividad}%, 
              logrando {aciertos} clasificaciones correctas de un total de {totalPaginas} páginas procesadas.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Errores Comunes */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, #7c2d12 0%, #a16207 100%)'
            : 'linear-gradient(90deg, #dc2626 0%, #f59e0b 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ErrorIcon />
            <Typography variant="h6">Análisis de Errores Comunes</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Aunque no se tienen un conteo específico de los errores comunes, aquellos identificados fueron:
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Stack spacing={2}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626'
              }}>
                <ErrorIcon sx={{ 
                  color: darkMode === 1 ? '#f87171' : '#dc2626', 
                  mr: 2, 
                  mt: 0.5 
                }} />
                <Box>
                  <Typography 
                    variant="subtitle2" 
                    fontWeight="bold"
                    sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                  >
                    División innecesaria de imágenes
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                  >
                    Haciendo dos descripciones de una sola imagen por poner un ejemplo
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ 
                display: 'flex', 
                alignItems: 'flex-start', 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626'
              }}>
                <ErrorIcon sx={{ 
                  color: darkMode === 1 ? '#f87171' : '#dc2626', 
                  mr: 2, 
                  mt: 0.5 
                }} />
                <Box>
                  <Typography 
                    variant="subtitle2" 
                    fontWeight="bold"
                    sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                  >
                    Malinterpretación de ilustraciones
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                  >
                    Dando descripciones que no están del todo familiares a lo que se ve
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Button
              variant="contained"
              startIcon={<ErrorIcon />}
              onClick={() => setOpenErroresModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#7c2d12' : '#dc2626',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#a16207' : '#b91c1c' 
                }
              }}
            >
              Ver análisis detallado de errores
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Marcas de Agua */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, #1B5E56 0%, #2E7D72 100%)'
            : 'linear-gradient(90deg, #0891b2 0%, #06b6d4 100%)',
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <WaterDropIcon />
            <Typography variant="h6">Análisis de Páginas con Marcas de Agua</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Sin embargo, había {paginasMarcasAgua} páginas con marcas de agua** y de estas **solo se presentaron errores en {erroresMarcasAgua}**.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                  <CircularProgress
                    variant="determinate"
                    value={parseFloat(efectividadMarcasAgua)}
                    size={80}
                    thickness={4}
                    sx={{ color: darkMode === 1 ? '#22d3ee' : '#0891b2' }}
                  />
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
                    <Typography 
                      variant="h5" 
                      component="div" 
                      sx={{ color: darkMode === 1 ? '#22d3ee' : '#0891b2' }}
                    >
                      {efectividadMarcasAgua}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mt: 1,
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                >
                  Efectividad con Marcas de Agua
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h3" 
                  component="div" 
                  sx={{ color: darkMode === 1 ? '#4ade80' : '#16a34a' }}
                >
                  {paginasMarcasAgua - erroresMarcasAgua}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                >
                  Éxitos con Marcas de Agua
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography 
                  variant="h3" 
                  component="div" 
                  sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                >
                  {erroresMarcasAgua}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                >
                  Errores con Marcas de Agua
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#0c4a6e' : '#e0f2fe', 
            borderLeft: darkMode === 1 ? '4px solid #22d3ee' : '4px solid #0891b2',
            p: 2,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="medium" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Resultado Destacado
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              El modelo demostró una excelente capacidad para manejar páginas con marcas de agua, 
              con una efectividad del {efectividadMarcasAgua}% en este subconjunto específico.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<WaterDropIcon />}
              onClick={() => setOpenMarcasAguaModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#0c4a6e' : '#0891b2',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#075985' : '#0e7490' 
                }
              }}
            >
              Ver detalles de marcas de agua
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Recursos */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, rgb(51, 37, 68) 0%, rgb(46, 25, 58) 100%)'
            : 'linear-gradient(90deg, #7E57C2 0%, #9575CD 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SchoolIcon />
            <Typography variant="h6">Recursos de Entrenamiento</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Los siguientes recursos fueron utilizados para el entrenamiento del modelo:
          </Typography>

          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
                textAlign: 'center'
              }}>
                <ImageIcon sx={{ 
                  fontSize: 40, 
                  color: darkMode === 1 ? '#60a5fa' : '#3b82f6', 
                  mb: 2 
                }} />
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Carpeta de Imágenes
                </Typography>
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Conjunto de imágenes utilizadas para el entrenamiento del modelo
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<LaunchIcon />}
                  href={carpetaImagenes}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ 
                    bgcolor: darkMode === 1 ? '#1e3a8a' : '#3b82f6',
                    '&:hover': { 
                      bgcolor: darkMode === 1 ? '#1e40af' : '#2563eb' 
                    }
                  }}
                >
                  Ver Carpeta
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
                textAlign: 'center'
              }}>
                <DescriptionIcon sx={{ 
                  fontSize: 40, 
                  color: darkMode === 1 ? '#4ade80' : '#16a34a', 
                  mb: 2 
                }} />
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Excel de Entrenamiento
                </Typography>
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Datos estructurados utilizados para generar el entrenamiento
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<LaunchIcon />}
                  href={excelEntrenamiento}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ 
                    bgcolor: darkMode === 1 ? '#15803d' : '#16a34a',
                    '&:hover': { 
                      bgcolor: darkMode === 1 ? '#166534' : '#15803d' 
                    }
                  }}
                >
                  Ver Excel
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Modal de Errores Detallados */}
      <Modal
        open={openErroresModal}
        onClose={() => setOpenErroresModal(false)}
        aria-labelledby="modal-errores"
      >
        <Box sx={modalStyle}>
          <Box sx={{
            ...modalHeaderStyle, 
            background: darkMode === 1
              ? 'linear-gradient(90deg, #7c2d12 0%, #a16207 100%)'
              : 'linear-gradient(90deg, #dc2626 0%, #f59e0b 100%)'
          }}>
            <Typography variant="h6" id="modal-errores">
              Análisis Detallado de Errores
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenErroresModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Tipos de Errores Identificados:
            </Typography>
            
            <Stack spacing={3} sx={{ mt: 2 }}>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  1. División innecesaria de imágenes
                </Typography>
                <Typography 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  El modelo ocasionalmente interpreta una sola imagen como múltiples elementos, 
                  generando dos o más descripciones para lo que debería ser una única descripción.
                </Typography>
                <Typography 
                  variant="subtitle2"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Ejemplo: Una ilustración compleja se describe como "imagen superior" e "imagen inferior" 
                  cuando debería tratarse como una sola entidad.
                </Typography>
              </Box>

              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  2. Malinterpretación de ilustraciones
                </Typography>
                <Typography 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  El modelo genera descripciones que no corresponden fielmente al contenido visual 
                  de las ilustraciones, creando interpretaciones inexactas o alejadas de la realidad.
                </Typography>
                <Typography 
                  variant="subtitle2"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Ejemplo: Describir elementos que no están presentes en la imagen o 
                  malinterpretar el contexto o significado de los elementos visuales.
                </Typography>
              </Box>
            </Stack>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#0f3460' : '#f0f7ff', 
              borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #4070F4',
              p: 2,
              borderRadius: '0 8px 8px 0',
              mt: 3
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="medium" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Recomendaciones para Mejora
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • Implementar validación contextual para evitar divisiones innecesarias de imágenes<br/>
                • Mejorar el entrenamiento con ejemplos más diversos de ilustraciones<br/>
                • Incorporar verificación cruzada para validar la precisión de las descripciones
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Modal de Marcas de Agua */}
      <Modal
        open={openMarcasAguaModal}
        onClose={() => setOpenMarcasAguaModal(false)}
        aria-labelledby="modal-marcas-agua"
      >
        <Box sx={modalStyle}>
          <Box sx={{
            ...modalHeaderStyle, 
            background: darkMode === 1
              ? 'linear-gradient(90deg, #1B5E56 0%, #2E7D72 100%)'
              : 'linear-gradient(90deg, #0891b2 0%, #06b6d4 100%)'
          }}>
            <Typography variant="h6" id="modal-marcas-agua">
              Análisis de Páginas con Marcas de Agua
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenMarcasAguaModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Rendimiento con Marcas de Agua:
            </Typography>
            
            <Grid container spacing={2} sx={{ mt: 1, mb: 3 }}>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc', borderRadius: 1 }}>
                  <Typography variant="h4" sx={{ color: darkMode === 1 ? '#22d3ee' : '#0891b2' }}>
                    {paginasMarcasAgua}
                  </Typography>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                    Total con Marcas
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: darkMode === 1 ? '#1f2937' : '#f0fdf4', borderRadius: 1 }}>
                  <Typography variant="h4" sx={{ color: darkMode === 1 ? '#4ade80' : '#16a34a' }}>
                    {paginasMarcasAgua - erroresMarcasAgua}
                  </Typography>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                    Éxitos
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2', borderRadius: 1 }}>
                  <Typography variant="h4" sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}>
                    {erroresMarcasAgua}
                  </Typography>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                    Errores
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            <Typography 
              paragraph
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
            >
              Las páginas con marcas de agua representaron un desafío especial para el modelo, 
              ya que estos elementos pueden interferir con la interpretación correcta del contenido visual.
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#0c4a6e' : '#e0f2fe', 
              borderLeft: darkMode === 1 ? '4px solid #22d3ee' : '4px solid #0891b2',
              p: 2,
              borderRadius: '0 8px 8px 0',
              mt: 2
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="medium" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Observaciones Clave
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • El modelo demostró robustez ante marcas de agua con {efectividadMarcasAgua}% de efectividad<br/>
                • Solo {erroresMarcasAgua} errores de {paginasMarcasAgua} páginas con marcas de agua<br/>
                • Esto sugiere que el entrenamiento fue efectivo para manejar interferencias visuales
              </Typography>
            </Box>

            <Box sx={{ mt: 3, p: 2, bgcolor: darkMode === 1 ? '#064e3b' : '#ecfdf5', borderRadius: 2 }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                <CheckCircleIcon sx={{ color: darkMode === 1 ? '#4ade80' : '#16a34a', fontSize: 20 }} />
                <Typography 
                  variant="subtitle2" 
                  fontWeight="bold"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Resultado Positivo
                </Typography>
              </Stack>
              <Typography 
                variant="body2"
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
              >
                La alta efectividad en páginas con marcas de agua indica que el modelo 
                puede distinguir entre contenido principal y elementos de fondo, 
                lo cual es crucial para aplicaciones prácticas.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte23MAY25;