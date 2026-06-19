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
import PsychologyIcon from '@mui/icons-material/Psychology';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte19AGO25 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openDiccionarioModal, setOpenDiccionarioModal] = useState(false);
  const [openResultadosModal, setOpenResultadosModal] = useState(false);

  // Datos del diccionario de marcas de agua
  const diccionarioMarcasAgua = [
    "sello", "lacre", "museo", "logotipo", "emblema", "logo", 
    "ornamento", "ornamental", "decorativo", "viñeta", "grabado",
    "tipográfico", "ex libris", "impresor", "editorial", "colofón",
    "esquina inferior", "inferior izquierda", "inferior derecha",
    "parte inferior", "esquina", "margen", "embellecimiento", 
    "distintivo", "institucional", "fachada", "arquitectónico",
    "procedencia", "afiliación", "talleres", "estampillas",
    "museo nacional de arte"
  ];

  // Datos de resultados del diccionario
  const resultadosDiccionario = {
    totalDescripciones: 161,
    errores: 27,
    efectividad: 83.23,
    aciertos: 134
  };

  // Datos del entrenamiento de red neuronal
  const datosEntrenamiento = {
    librosUtilizados: 31,
    descripcionesGeneradas: 839,
    descripcionesEntrenamiento: 586,
    descripcionesValidacion: 252,
    efectividadFinal: 98.4
  };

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
        Análisis de Marcas de Agua - 19 Agosto 2025
      </Typography>

      {/* Sección 1: Diccionario de Marcas de Agua */}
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
            <WaterDropIcon />
            <Typography variant="h6">Diccionario de Marcas de Agua</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Nuevo diccionario generado** con 20 descripciones de marcas de agua "Figuras Humanas" y "Museo Nacional", 
            diseñado para mejorar la detección y clasificación de elementos acuosos en documentos históricos.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Resultados del Diccionario
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={resultadosDiccionario.efectividad}
                    size={100}
                    thickness={4}
                    sx={{ color: '#60a5fa' }}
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
                      sx={{ color: '#60a5fa' }}
                    >
                      {resultadosDiccionario.efectividad.toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                    mb: 1
                  }}
                >
                  {resultadosDiccionario.aciertos}/{resultadosDiccionario.totalDescripciones} aciertos
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                >
                  {resultadosDiccionario.errores} errores detectados
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f9ff',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #0ea5e9',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Estadísticas del Proceso
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box>
                    <Typography 
                      variant="h4" 
                      sx={{ color: '#0ea5e9' }}
                    >
                      {resultadosDiccionario.totalDescripciones}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                    >
                      Descripciones generadas
                    </Typography>
                  </Box>
                  <Box>
                    <Typography 
                      variant="h4" 
                      sx={{ color: '#10b981' }}
                    >
                      {resultadosDiccionario.aciertos}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                    >
                      Clasificaciones correctas
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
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
              Análisis de Resultados del Diccionario
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Efectividad del 83.23%** en la detección de marcas de agua<br/>
              • **27 errores identificados** entre descripciones conservadas y eliminadas incorrectamente<br/>
              • **134 clasificaciones correctas** de 161 descripciones procesadas<br/>
              • **Necesidad de mejora** identificada para optimizar la precisión
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<DescriptionIcon />}
              onClick={() => setOpenDiccionarioModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#1a2744' : '#4070F4',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#0f1a2e' : '#2c3e67' 
                }
              }}
            >
              Ver diccionario completo
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Entrenamiento de Red Neuronal */}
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
            <PsychologyIcon />
            <Typography variant="h6">Entrenamiento de Red Neuronal</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Segunda solución implementada** mediante entrenamiento de red neuronal para clasificación de marcas de agua, 
            utilizando un conjunto de datos ampliado y técnicas de machine learning.
          </Typography>

          {/* Proceso de Preparación */}
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              mt: 3,
              textAlign: 'center'
            }}
          >
            Proceso de Preparación de Datos
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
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
                  Libros Procesados
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#14b8a6' }}
                >
                  {datosEntrenamiento.librosUtilizados}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Contenían imágenes y marcas de agua
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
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
                  Descripciones Generadas
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#14b8a6' }}
                >
                  {datosEntrenamiento.descripcionesGeneradas}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Procesadas con Gemini
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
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
                  Código Python
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#14b8a6' }}
                >
                  ✓
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Selección y procesamiento
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* División de Datos */}
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              mt: 4,
              textAlign: 'center'
            }}
          >
            División de Datos para Entrenamiento
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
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
                  Datos de Entrenamiento
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#2dd4bf' }}
                >
                  {datosEntrenamiento.descripcionesEntrenamiento}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Descripciones utilizadas para entrenar el modelo
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #f87171' : '2px solid #dc2626',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Datos de Validación
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#f87171' }}
                >
                  {datosEntrenamiento.descripcionesValidacion}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Descripciones para validar el entrenamiento
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Resultado Final */}
          <Box sx={{ 
            p: 4, 
            bgcolor: darkMode === 1 ? '#134e4a' : '#f0fdfa', 
            borderRadius: 2,
            border: darkMode === 1 ? '2px solid #2dd4bf' : '2px solid #14b8a6',
            textAlign: 'center',
            mt: 3
          }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Efectividad Final del Modelo
            </Typography>
            <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
              <CircularProgress
                variant="determinate"
                value={datosEntrenamiento.efectividadFinal}
                size={120}
                thickness={6}
                sx={{ color: '#2dd4bf' }}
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
                  variant="h3" 
                  component="div" 
                  sx={{ color: '#2dd4bf' }}
                >
                  {datosEntrenamiento.efectividadFinal.toFixed(1)}%
                </Typography>
              </Box>
            </Box>
            <Typography 
              variant="body1" 
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
            >
              Precisión en la clasificación de marcas de agua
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
              Conclusiones del Entrenamiento
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Mejora significativa** de 83.23% a 98.4% (+15.17 puntos porcentuales)<br/>
              • **Proceso sistemático** con 31 libros y 839 descripciones procesadas<br/>
              • **División optimizada** de datos: 70% entrenamiento, 30% validación<br/>
              • **Código Python personalizado** para selección y procesamiento de páginas<br/>
              • **Solución robusta** que supera ampliamente el enfoque basado en diccionario
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<TrendingUpIcon />}
              onClick={() => setOpenResultadosModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#0f766e' : '#0d9488',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#115e59' : '#0f766e' 
                }
              }}
            >
              Ver resultados detallados
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Modal del Diccionario */}
      <Modal
        open={openDiccionarioModal}
        onClose={() => setOpenDiccionarioModal(false)}
        aria-labelledby="modal-diccionario"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-diccionario">
              Diccionario de Marcas de Agua
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenDiccionarioModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Términos para Detección de Marcas de Agua
            </Typography>
            
            <Typography 
              variant="body2" 
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
            >
              Este diccionario incluye 32 términos específicos para identificar marcas de agua relacionadas con "Figuras Humanas" y "Museo Nacional":
            </Typography>
            
            <Grid container spacing={2}>
              {diccionarioMarcasAgua.map((termino, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Chip
                    label={termino}
                    sx={{
                      bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f7ff',
                      color: darkMode === 1 ? '#e0e0e0' : '#1e40af',
                      border: darkMode === 1 ? '1px solid #404040' : '1px solid #3b82f6',
                      '&:hover': {
                        bgcolor: darkMode === 1 ? '#404040' : '#dbeafe'
                      }
                    }}
                  />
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
                Categorías del Diccionario
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Elementos institucionales**: museo, logotipo, emblema, distintivo<br/>
                • **Elementos decorativos**: ornamento, ornamental, decorativo, viñeta<br/>
                • **Elementos tipográficos**: tipográfico, ex libris, impresor, editorial<br/>
                • **Ubicaciones**: esquina inferior, parte inferior, margen, esquina<br/>
                • **Elementos específicos**: sello, lacre, grabado, colofón
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Modal de Resultados Detallados */}
      <Modal
        open={openResultadosModal}
        onClose={() => setOpenResultadosModal(false)}
        aria-labelledby="modal-resultados"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-resultados">
              Resultados Detallados del Entrenamiento
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenResultadosModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Comparación de Enfoques
            </Typography>
            
            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} md={6}>
                <Paper sx={{ 
                  p: 3, 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                  border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: '#60a5fa', textAlign: 'center' }}
                  >
                    Enfoque de Diccionario
                  </Typography>
                  <Typography variant="h4" sx={{ color: '#60a5fa', textAlign: 'center' }}>
                    83.23%
                  </Typography>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', textAlign: 'center' }}>
                    134/161 aciertos
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                      <strong>Ventajas:</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                      • Implementación simple<br/>
                      • Procesamiento rápido<br/>
                      • Fácil mantenimiento
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mt: 1 }}>
                      <strong>Limitaciones:</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                      • Precisión limitada<br/>
                      • Falta de adaptabilidad<br/>
                      • Errores frecuentes
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Paper sx={{ 
                  p: 3, 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                  border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: '#14b8a6', textAlign: 'center' }}
                  >
                    Red Neuronal
                  </Typography>
                  <Typography variant="h4" sx={{ color: '#14b8a6', textAlign: 'center' }}>
                    98.4%
                  </Typography>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', textAlign: 'center' }}>
                    Alta precisión en validación
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                      <strong>Ventajas:</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                      • Alta precisión<br/>
                      • Adaptabilidad<br/>
                      • Aprendizaje continuo
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mt: 1 }}>
                      <strong>Consideraciones:</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                      • Requiere entrenamiento<br/>
                      • Mayor complejidad<br/>
                      • Necesita datos de calidad
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
            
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
                Recomendación Final
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **La red neuronal es la solución recomendada** con 98.4% de efectividad<br/>
                • **Mejora de 15.17 puntos porcentuales** sobre el enfoque de diccionario<br/>
                • **Proceso escalable** que puede mejorar con más datos<br/>
                • **Implementación robusta** para clasificación automática de marcas de agua<br/>
                • **Base sólida** para futuras mejoras y optimizaciones
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte19AGO25;
