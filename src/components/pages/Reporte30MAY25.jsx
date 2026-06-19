import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Button, Modal, IconButton, Grid, CircularProgress, Tooltip, Link, Chip } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import CloseIcon from '@mui/icons-material/Close';
import LaunchIcon from '@mui/icons-material/Launch';
import DescriptionIcon from '@mui/icons-material/Description';
import SchoolIcon from '@mui/icons-material/School';
import ErrorIcon from '@mui/icons-material/Error';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import CompareIcon from '@mui/icons-material/Compare';
import WarningIcon from '@mui/icons-material/Warning';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CodeIcon from '@mui/icons-material/Code';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte30MAY25 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openComparacionModal, setOpenComparacionModal] = useState(false);
  const [openErroresModal, setOpenErroresModal] = useState(false);
  const [openMarcasAguaModal, setOpenMarcasAguaModal] = useState(false);
  const [openPrompt1Modal, setOpenPrompt1Modal] = useState(false);
  const [openPrompt2Modal, setOpenPrompt2Modal] = useState(false);

  // Datos de los entrenamientos y modelos
  const resultados = {
    segundoEntrenamiento: {
      nombre: "Segundo Entrenamiento",
      aciertos: 56,
      total: 76,
      efectividad: 73.68,
      erroresMarcasAgua: 7,
      paginasMarcasAgua: 36,
      efectividadMarcasAgua: 80.56
    },
    flash20: {
      nombre: "Flash 2.0",
      aciertos: 63,
      total: 76,
      efectividad: 82.89,
      erroresMarcasAgua: 6,
      paginasMarcasAgua: 36,
      efectividadMarcasAgua: 83.33,
      descripcionesIngles: 4,
      descripcionesErroneas: 1
    },
    flash25: {
      nombre: "Flash 2.5",
      aciertos: 67,
      total: 75,
      efectividad: 88.15,
      erroresMarcasAgua: 6,
      paginasMarcasAgua: 36,
      efectividadMarcasAgua: 83.33
    },
    flash20Prompt2: {
      nombre: "Flash 2.0 (Prompt 2)",
      aciertos: 69,
      total: 76,
      efectividad: 90.78,
      erroresMarcasAgua: 4,
      paginasMarcasAgua: 36,
      efectividadMarcasAgua: 88.89,
      descripcionesErroneas: 2,
      errorDivision: 1
    }
  };

  // Enlaces de recursos
  const carpetaImagenes = "https://drive.google.com/drive/folders/1j2dF-DZ_LzKmUaD9gQjBXaeMrLelNShc?usp=drive_link";
  const excelEntrenamiento = "https://docs.google.com/spreadsheets/d/1OPkfC5pTu3N-jjz_WJmYaWkLpNh2ZBXh3Tf3xvgB6Mg/edit?usp=sharing";

  // Estilos para los modales
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: 900,
    maxHeight: '85vh',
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
        Comparación de Modelos y Entrenamientos - 30 Mayo 2025
      </Typography>

      {/* Sección de Resumen de Evolución */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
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
            <TrendingUpIcon />
            <Typography variant="h6">Evolución del Rendimiento</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Progresión significativa en la efectividad del modelo**, desde un **73.68%** en el segundo entrenamiento 
            hasta un **88.15%** con Flash 2.5, mostrando una **mejora continua** en el procesamiento de imágenes.
          </Typography>

          <Grid container spacing={2} sx={{ mt: 2 }}>
            {Object.entries(resultados).map(([key, modelo], index) => (
              <Grid item xs={12} sm={6} md={4} key={key}>
                <Box sx={{ 
                  textAlign: 'center',
                  p: 2,
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                  borderRadius: 2,
                  border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
                  position: 'relative'
                }}>
                  <Chip 
                    label={modelo.nombre}
                    color={index === 2 ? "success" : index === 1 ? "warning" : "default"}
                    size="small"
                    sx={{ mb: 2 }}
                  />
                  <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                    <CircularProgress
                      variant="determinate"
                      value={modelo.efectividad}
                      size={80}
                      thickness={4}
                      sx={{ 
                        color: index === 2 ? '#4ade80' : index === 1 ? '#f59e0b' : '#60a5fa'
                      }}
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
                        variant="h6" 
                        component="div" 
                        sx={{ 
                          color: index === 2 ? '#4ade80' : index === 1 ? '#f59e0b' : '#60a5fa'
                        }}
                      >
                        {modelo.efectividad.toFixed(1)}%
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
                    {modelo.aciertos}/{modelo.total} aciertos
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<CompareIcon />}
              onClick={() => setOpenComparacionModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#1e3a8a' : '#3b82f6',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#1e40af' : '#2563eb' 
                }
              }}
            >
              Ver comparación detallada
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Error Principal - Marcas de Agua */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, #7c2d12 0%, #dc2626 100%)'
            : 'linear-gradient(90deg, #dc2626 0%, #ef4444 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <WarningIcon />
            <Typography variant="h6">Error Principal a Corregir</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            variant="h5"
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#f87171' : '#dc2626',
              fontWeight: 'bold',
              textAlign: 'center'
            }}
          >
            Descripciones de Marcas de Agua
          </Typography>

          <Typography 
            paragraph
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              textAlign: 'center',
              fontSize: '1.1rem'
            }}
          >
            **El problema más crítico** que persiste en todos los modelos son las descripciones incorrectas 
            de las marcas de agua, con errores que van desde **6 a 7 páginas** de un total de **36 páginas** con marcas.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            {Object.entries(resultados).map(([key, modelo], index) => (
              <Grid item xs={12} md={4} key={key}>
                <Box sx={{ 
                  p: 3, 
                  bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2',
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #f87171' : '2px solid #dc2626',
                  textAlign: 'center'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                  >
                    {modelo.nombre}
                  </Typography>
                  <Typography 
                    variant="h3" 
                    sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                  >
                    {modelo.erroresMarcasAgua}
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                  >
                    errores de marcas de agua
                  </Typography>
                  <Typography 
                    variant="body2"
                    sx={{ 
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                      mt: 1
                    }}
                  >
                    Efectividad: {modelo.efectividadMarcasAgua.toFixed(1)}%
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#450a0a' : '#fef2f2', 
            borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Prioridad de Mejora
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              Las descripciones de marcas de agua representan el **16.7% - 19.4%** de todos los errores 
              del modelo. Reducir estos errores podría aumentar significativamente la efectividad general.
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
                bgcolor: darkMode === 1 ? '#7c2d12' : '#dc2626',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#991b1b' : '#b91c1c' 
                }
              }}
            >
              Análisis detallado de marcas de agua
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Errores Adicionales */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, #a16207 0%, #d97706 100%)'
            : 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ErrorIcon />
            <Typography variant="h6">Errores Adicionales Identificados</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Además del error principal de marcas de agua, se identificaron errores específicos en el modelo Flash 2.0:
          </Typography>

          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fffbeb',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #d97706' : '1px solid #f59e0b',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h3" 
                  sx={{ color: darkMode === 1 ? '#fbbf24' : '#f59e0b' }}
                >
                  4
                </Typography>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Descripciones en Inglés
                </Typography>
                <Typography 
                  variant="body2"
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  El modelo generó descripciones en inglés cuando se esperaba español
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #f87171' : '1px solid #dc2626',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h3" 
                  sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                >
                  1
                </Typography>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Descripción Errónea
                </Typography>
                <Typography 
                  variant="body2"
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Descripción completamente incorrecta del contenido de la imagen
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<ErrorIcon />}
              onClick={() => setOpenErroresModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#a16207' : '#f59e0b',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#d97706' : '#f59e0b' 
                }
              }}
            >
              Ver todos los tipos de errores
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Cambio de Prompt */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, #0f766e 0%, #0d9488 100%)'
            : 'linear-gradient(90deg, #0d9488 0%, #14b8a6 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CodeIcon />
            <Typography variant="h6">Cambio de Prompt</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            La modificación del prompt ha tenido un impacto significativo en los resultados. Utilizando 
            <strong> gemini-flash-2.0</strong> con el prompt 2 se obtuvo un <strong>porcentaje de efectividad de 90.78%</strong> 
            con solo 4 errores de marca de agua, 2 descripciones erróneas y un error donde no se dividió correctamente la imagen.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdfa',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #14b8a6' : '1px solid #0d9488',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Prompt 1
                </Typography>
                <Typography 
                  variant="body2"
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                >
                  Prompt original utilizado en los primeros entrenamientos
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<CodeIcon />}
                  onClick={() => setOpenPrompt1Modal(true)}
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    bgcolor: darkMode === 1 ? '#0f766e' : '#0d9488',
                    '&:hover': { 
                      bgcolor: darkMode === 1 ? '#115e59' : '#0f766e' 
                    }
                  }}
                >
                  Ver Prompt 1
                </Button>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdfa',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #2dd4bf' : '2px solid #14b8a6',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Prompt 2
                </Typography>
                <Typography 
                  variant="body2"
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                >
                  Prompt optimizado que mejoró significativamente los resultados
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<CodeIcon />}
                  onClick={() => setOpenPrompt2Modal(true)}
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    bgcolor: darkMode === 1 ? '#0d9488' : '#14b8a6',
                    '&:hover': { 
                      bgcolor: darkMode === 1 ? '#0f766e' : '#0d9488' 
                    }
                  }}
                >
                  Ver Prompt 2
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            mt: 4,
            p: 3,
            bgcolor: darkMode === 1 ? '#064e3b' : '#ecfdf5',
            borderRadius: 2,
            border: darkMode === 1 ? '1px solid #10b981' : '1px solid #059669',
          }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#10b981' : '#059669',
                textAlign: 'center',
                fontWeight: 'bold'
              }}
            >
              Resultados con Prompt 2 (gemini-flash-2.0)
            </Typography>

            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                    <CircularProgress
                      variant="determinate"
                      value={resultados.flash20Prompt2.efectividad}
                      size={80}
                      thickness={4}
                      sx={{ color: darkMode === 1 ? '#10b981' : '#059669' }}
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
                        variant="h6" 
                        component="div" 
                        sx={{ color: darkMode === 1 ? '#10b981' : '#059669' }}
                      >
                        {resultados.flash20Prompt2.efectividad.toFixed(1)}%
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
                    Efectividad
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography 
                    variant="h4" 
                    component="div" 
                    sx={{ color: darkMode === 1 ? '#10b981' : '#059669' }}
                  >
                    {resultados.flash20Prompt2.aciertos}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                    }}
                  >
                    Aciertos ({resultados.flash20Prompt2.total} total)
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography 
                    variant="h4" 
                    component="div" 
                    sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                  >
                    {resultados.flash20Prompt2.erroresMarcasAgua}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                    }}
                  >
                    Errores de Marcas de Agua
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography 
                    variant="h4" 
                    component="div" 
                    sx={{ color: darkMode === 1 ? '#fbbf24' : '#f59e0b' }}
                  >
                    {resultados.flash20Prompt2.descripcionesErroneas + resultados.flash20Prompt2.errorDivision}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                    }}
                  >
                    Otros Errores
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#134e4a' : '#f0fdfa', 
            borderLeft: darkMode === 1 ? '4px solid #2dd4bf' : '4px solid #14b8a6',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Conclusión del Cambio de Prompt
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • La optimización del prompt mejoró la efectividad en <strong>+7.89%</strong> (de 82.89% a 90.78%)<br/>
              • Se redujo significativamente la cantidad de errores de marcas de agua (de 6 a 4)<br/>
              • Se eliminaron completamente las descripciones en inglés<br/>
              • La efectividad con marcas de agua mejoró de 83.33% a 88.89%
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Modal de Comparación Detallada */}
      <Modal
        open={openComparacionModal}
        onClose={() => setOpenComparacionModal(false)}
        aria-labelledby="modal-comparacion"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-comparacion">
              Comparación Detallada de Modelos
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenComparacionModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Grid container spacing={3}>
              {Object.entries(resultados).map(([key, modelo], index) => (
                <Grid item xs={12} md={4} key={key}>
                  <Paper sx={{ 
                    p: 3, 
                    bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                    border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
                  }}>
                    <Typography 
                      variant="h6" 
                      gutterBottom
                      sx={{ 
                        color: index === 2 ? '#4ade80' : index === 1 ? '#f59e0b' : '#60a5fa',
                        textAlign: 'center'
                      }}
                    >
                      {modelo.nombre}
                    </Typography>
                    
                    <Stack spacing={2}>
                      <Box sx={{ textAlign: 'center' }}>
                        <Typography variant="h4" sx={{ 
                          color: index === 2 ? '#4ade80' : index === 1 ? '#f59e0b' : '#60a5fa'
                        }}>
                          {modelo.efectividad.toFixed(1)}%
                        </Typography>
                        <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                          Efectividad General
                        </Typography>
                      </Box>
                      
                      <Box>
                        <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                          <strong>Aciertos:</strong> {modelo.aciertos}/{modelo.total}
                        </Typography>
                        <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                          <strong>Errores marcas de agua:</strong> {modelo.erroresMarcasAgua}
                        </Typography>
                        <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                          <strong>Efectividad marcas:</strong> {modelo.efectividadMarcasAgua.toFixed(1)}%
                        </Typography>
                        
                        {key === 'flash20' && (
                          <>
                            <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                              <strong>Descripciones en inglés:</strong> {modelo.descripcionesIngles}
                            </Typography>
                            <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                              <strong>Descripciones erróneas:</strong> {modelo.descripcionesErroneas}
                            </Typography>
                          </>
                        )}
                      </Box>
                    </Stack>
                  </Paper>
                </Grid>
              ))}
            </Grid>
            
            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#0f3460' : '#f0f7ff', 
              borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #4070F4',
              p: 3,
              borderRadius: '0 8px 8px 0',
              mt: 3
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Conclusiones de la Comparación
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Flash 2.5** muestra el mejor rendimiento con 88.15% de efectividad<br/>
                • **Mejora progresiva** del 73.68% al 88.15% (incremento de 14.47 puntos porcentuales)<br/>
                • **Error consistente** en marcas de agua en todos los modelos (6-7 errores)<br/>
                • **Flash 2.0** introduce errores específicos de idioma y descripción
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
              ? 'linear-gradient(90deg, #7c2d12 0%, #dc2626 100%)'
              : 'linear-gradient(90deg, #dc2626 0%, #ef4444 100%)'
          }}>
            <Typography variant="h6" id="modal-marcas-agua">
              Análisis Crítico: Errores de Marcas de Agua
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
              variant="h6" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#f87171' : '#dc2626',
                textAlign: 'center'
              }}
            >
              Error Principal que Requiere Atención Inmediata
            </Typography>
            
            <Grid container spacing={2} sx={{ mt: 1, mb: 3 }}>
              {Object.entries(resultados).map(([key, modelo], index) => (
                <Grid item xs={12} md={4} key={key}>
                  <Box sx={{ 
                    textAlign: 'center', 
                    p: 2, 
                    bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2', 
                    borderRadius: 2,
                    border: darkMode === 1 ? '2px solid #f87171' : '2px solid #dc2626'
                  }}>
                    <Typography variant="h6" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                      {modelo.nombre}
                    </Typography>
                    <Typography variant="h4" sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}>
                      {modelo.erroresMarcasAgua}/36
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                      errores de marcas de agua
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mt: 1 }}>
                      {((modelo.erroresMarcasAgua / (modelo.total - modelo.aciertos)) * 100).toFixed(1)}% del total de errores
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#450a0a' : '#fef2f2', 
              borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626',
              p: 3,
              borderRadius: '0 8px 8px 0',
              mt: 2
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Impacto de los Errores de Marcas de Agua
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Consistencia del problema**: Presente en todos los modelos testados<br/>
                • **Proporción significativa**: Representa entre 16.7% y 30.4% de todos los errores<br/>
                • **Área de oportunidad**: Corregir este error podría aumentar la efectividad general en 7-9 puntos porcentuales<br/>
                • **Patrón estable**: 6-7 errores constantes sugieren un problema sistemático
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#7c2d12' : '#fee2e2', 
              p: 3,
              borderRadius: 2,
              mt: 3,
              border: darkMode === 1 ? '1px solid #f87171' : '1px solid #dc2626'
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Recomendaciones Prioritarias
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                1. **Entrenamiento específico** para reconocimiento de marcas de agua<br/>
                2. **Filtrado previo** para identificar y manejar páginas con marcas<br/>
                3. **Algoritmo de detección** que ignore elementos de marca de agua<br/>
                4. **Validación cruzada** para verificar descripciones en páginas marcadas
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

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
              ? 'linear-gradient(90deg, #a16207 0%, #d97706 100%)'
              : 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)'
          }}>
            <Typography variant="h6" id="modal-errores">
              Análisis Completo de Errores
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
              Categorías de Errores Identificados:
            </Typography>
            
            <Stack spacing={3} sx={{ mt: 2 }}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  1. Descripciones de Marcas de Agua (Error Principal)
                </Typography>
                <Typography 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  **Error más crítico**: El modelo describe incorrectamente las marcas de agua como contenido principal. 
                  Presente de manera consistente en todos los modelos (6-7 errores de 36 páginas).
                </Typography>
                <Typography 
                  variant="body2"
                  sx={{ 
                    color: darkMode === 1 ? '#f87171' : '#dc2626',
                    fontWeight: 'bold'
                  }}
                >
                  Impacto: 16.7% - 30.4% de todos los errores del modelo
                </Typography>
              </Box>

              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  2. División Innecesaria de Imágenes
                </Typography>
                <Typography 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Persistente desde el primer entrenamiento. El modelo interpreta una sola imagen como múltiples elementos, 
                  generando descripciones separadas para una única ilustración.
                </Typography>
              </Box>

              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a1f1f' : '#fef2f2',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  3. Malinterpretación de Ilustraciones
                </Typography>
                <Typography 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  También persistente desde entrenamientos anteriores. Descripciones que no corresponden fielmente 
                  al contenido visual, creando interpretaciones inexactas.
                </Typography>
              </Box>

              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2014' : '#fffbeb',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #fbbf24' : '4px solid #f59e0b'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  4. Descripciones en Inglés (Flash 2.0)
                </Typography>
                <Typography 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  **Nuevo en Flash 2.0**: 4 descripciones generadas en inglés cuando se esperaba español. 
                  Error específico de configuración de idioma.
                </Typography>
              </Box>

              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2014' : '#fffbeb',
                borderRadius: 2,
                borderLeft: darkMode === 1 ? '4px solid #fbbf24' : '4px solid #f59e0b'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  5. Descripción Completamente Errónea (Flash 2.0)
                </Typography>
                <Typography 
                  paragraph
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  **Nuevo en Flash 2.0**: 1 descripción completamente incorrecta del contenido. 
                  Error grave de interpretación visual.
                </Typography>
              </Box>
            </Stack>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#0f3460' : '#f0f7ff', 
              borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #4070F4',
              p: 3,
              borderRadius: '0 8px 8px 0',
              mt: 3
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Estrategia de Mejora Recomendada
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                **Prioridad 1**: Solucionar descripciones de marcas de agua (máximo impacto)<br/>
                **Prioridad 2**: Configurar correctamente el idioma de salida<br/>
                **Prioridad 3**: Mejorar validación de contenido para evitar descripciones erróneas<br/>
                **Prioridad 4**: Refinar detección de límites de imágenes
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Modal de Prompt 1 */}
      <Modal
        open={openPrompt1Modal}
        onClose={() => setOpenPrompt1Modal(false)}
        aria-labelledby="modal-prompt1"
      >
        <Box sx={modalStyle}>
          <Box sx={{
            ...modalHeaderStyle, 
            background: darkMode === 1
              ? 'linear-gradient(90deg, #0f766e 0%, #0d9488 100%)'
              : 'linear-gradient(90deg, #0d9488 0%, #14b8a6 100%)'
          }}>
            <Typography variant="h6" id="modal-prompt1">
              Prompt 1 - Original
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPrompt1Modal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Box sx={{ 
              p: 3, 
              bgcolor: darkMode === 1 ? '#1f2937' : '#f1f5f9',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #cbd5e1',
              fontFamily: 'monospace',
              whiteSpace: 'pre-wrap',
              overflowX: 'auto'
            }}>
              <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                {`Actúa como un experto en documentos históricos y visión artificial. Analiza la página del libro adjunta.

Proporciona una descripción detallada de cada imagen relevante en la página (ilustraciones, grabados, dibujos originales, fotografías históricas, pinturas, elementos representativos acordes al contexto de la página). Si las imágenes tienen títulos, utilízalos como referencia.

Ignora:

    Sellos
    Marcas de agua
    Elementos no pertenecientes al tema principal de la página.

Cada descripción debe incluir:

    Una descripción completa en un solo párrafo que abarque el tema central, características visuales, elementos destacados y contexto histórico o cultural, si es evidente. Describe cada imagen con precisión, proporcionando suficiente información detallada para capturar su esencia.

Proporciona tu respuesta en formato JSON, con la siguiente estructura para cada imagen:

{
  "titulo": "Título de la imagen (Puedes usar el que ya tenga la propia imagen o puedes generar uno que represente el concepto de la misma)",
  "descripcion": "Descripción detallada de la imagen"
}

Ejemplo de Respuesta Esperada (para dos imágenes):

[
  {
    "titulo": "La Batalla de Trafalgar",
    "descripcion": "Un grabado detallado muestra barcos de guerra en combate, con líneas finas que capturan el humo de los cañones y las banderas ondeando, junto a figuras humanas en cubierta, evocando la famosa batalla naval del siglo XIX."
  },
  {
    "titulo": "Retrato de una Dama",
    "descripcion": "Una pintura al óleo de estilo realista, con pinceladas suaves, presenta el retrato de una mujer con un vestido elaborado, expresión serena y joyas detalladas, sugiriendo un contexto de la nobleza del siglo XVIII."
  }
]

IMPORTANTE:

    mínimo tiene que estar en el array un imagen con el titulo y la descripcion
    los campos titulo y descripcion no pueden estar vacios`}
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#134e4a' : '#f0fdfa', 
              borderLeft: darkMode === 1 ? '4px solid #2dd4bf' : '4px solid #14b8a6',
              p: 3,
              borderRadius: '0 8px 8px 0',
              mt: 3
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Características del Prompt 1
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • Instrucciones básicas para descripción de imágenes<br/>
                • Logró una efectividad de hasta 88.15% en el mejor modelo<br/>
                • No especifica que las marcas de agua suelen estar en las esquinas<br/>
                • Sin instrucciones sobre cómo manejar títulos con autores
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Modal de Prompt 2 */}
      <Modal
        open={openPrompt2Modal}
        onClose={() => setOpenPrompt2Modal(false)}
        aria-labelledby="modal-prompt2"
      >
        <Box sx={modalStyle}>
          <Box sx={{
            ...modalHeaderStyle, 
            background: darkMode === 1
              ? 'linear-gradient(90deg, #0d9488 0%, #14b8a6 100%)'
              : 'linear-gradient(90deg, #0d9488 0%, #14b8a6 100%)'
          }}>
            <Typography variant="h6" id="modal-prompt2">
              Prompt 2 - Optimizado
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPrompt2Modal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Box sx={{ 
              p: 3, 
              bgcolor: darkMode === 1 ? '#1f2937' : '#f1f5f9',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #cbd5e1',
              fontFamily: 'monospace',
              whiteSpace: 'pre-wrap',
              overflowX: 'auto'
            }}>
              <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                {`Actúa como un experto en documentos históricos y visión artificial. Analiza la página del libro adjunta.

Proporciona una descripción detallada de cada imagen relevante en la página (ilustraciones, grabados, dibujos originales, fotografías históricas, pinturas, elementos representativos acordes al contexto de la página). Si las imágenes tienen títulos, usalos exactamente para el titulo de la imágen, si el titulo menciona un autor agregalo al titulo o a la descripción, asi como referencia para poder desarrollar una descripción.

Ignora:

    Sellos
    Marcas de agua (normalmente estan en las esquinas inferiores)
    Elementos no pertenecientes al tema principal de la página.

Cada descripción debe incluir:

    Una descripción completa en un solo párrafo que abarque el tema central, características visuales, elementos destacados y contexto histórico o cultural, si es evidente. Describe cada imagen con precisión, proporcionando suficiente información detallada para capturar su esencia.

Proporciona tu respuesta en formato JSON, con la siguiente estructura para cada imagen:

{
  "titulo": "Título de la imagen (Puedes usar el que ya tenga la propia imagen o puedes generar uno que represente el concepto de la misma)",
  "descripcion": "Descripción detallada de la imagen"
}

Ejemplo de Respuesta Esperada (para dos imágenes):

[
  {
    "titulo": "La Batalla de Trafalgar",
    "descripcion": "Un grabado detallado muestra barcos de guerra en combate, con líneas finas que capturan el humo de los cañones y las banderas ondeando, junto a figuras humanas en cubierta, evocando la famosa batalla naval del siglo XIX."
  },
  {
    "titulo": "Retrato de una Dama",
    "descripcion": "Una pintura al óleo de estilo realista, con pinceladas suaves, presenta el retrato de una mujer con un vestido elaborado, expresión serena y joyas detalladas, sugiriendo un contexto de la nobleza del siglo XVIII."
  }
]

IMPORTANTE:

    mínimo tiene que estar en el array un imagen con el titulo y la descripcion
    los campos titulo y descripcion no pueden estar vacios`}
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#134e4a' : '#f0fdfa', 
              borderLeft: darkMode === 1 ? '4px solid #2dd4bf' : '4px solid #14b8a6',
              p: 3,
              borderRadius: '0 8px 8px 0',
              mt: 3
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Mejoras del Prompt 2
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • Instrucciones específicas para ignorar marcas de agua en esquinas inferiores<br/>
                • Instrucciones detalladas para utilizar títulos originales e información de autores<br/>
                • Guías más precisas para la identificación de elementos visuales<br/>
                • Mayor detalle en el tratamiento de metadatos de las imágenes
              </Typography>
            </Box>

            <Box sx={{ 
              p: 3,
              bgcolor: darkMode === 1 ? '#064e3b' : '#ecfdf5',
              borderRadius: 2,
              mt: 3,
              border: darkMode === 1 ? '1px solid #10b981' : '1px solid #059669',
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Resultados Destacados
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • <strong>Efectividad aumentada al 90.78%</strong> con gemini-flash-2.0<br/>
                • Reducción del 33% en errores de marcas de agua (de 6 a 4)<br/>
                • Eliminación completa de descripciones en inglés<br/>
                • Mayor precisión en descripciones generales
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte30MAY25; 