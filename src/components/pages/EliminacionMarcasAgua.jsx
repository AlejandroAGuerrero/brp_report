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
import FilterListIcon from '@mui/icons-material/FilterList';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const EliminacionMarcasAgua = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openDiccionarioModal, setOpenDiccionarioModal] = useState(false);

  // Datos de las pruebas
  const datosPruebas = {
    prueba1: {
      nombre: "Prueba 1 - Solo marcas de agua",
      elementosOriginales: 16,
      elementosEliminados: 8,
      elementosConservados: 8,
      arraysConContenido: 8,
      efectividad: 100.00,
      descripcion: "8 JSON con descripciones de marcas de agua, una descripción correcta y una segunda con descripción de marcas de agua. Rango de coincidencias: 3"
    },
    prueba2: {
      nombre: "Prueba 2 - Mezcla de descripciones",
      elementosOriginales: 96,
      elementosEliminados: 9,
      elementosConservados: 87,
      arraysConContenido: 73,
      efectividad: 98.95,
      descripcion: "74 JSON y 96 descripciones, de las cuales 8 son de marcas de agua"
    },
    prueba3: {
      nombre: "Prueba 3 - 100 páginas completas",
      elementosOriginales: 159,
      elementosEliminados: 16,
      elementosConservados: 143,
      arraysConContenido: 100,
      efectividad: 82.39,
      efectividadSoloMarcas: 38.30,
      descripcion: "100 páginas procesadas para obtención de descripciones"
    }
  };

  // Diccionario de palabras clave
  const diccionarioMarcasAgua = [
    "esquina inferior izquierda", "inferior de la página", "pequeña ilustración", 
    "pequeño grabado", "pequeña viñeta", "figuras estilizadas", "estilizada",  
    "estilizadas", "estilizado", "líneas simples", "elemento decorativo", 
    "elementos decorativos", "antropomórficas", "antropomórfico", "creciente lunar", 
    "disco solar", "luna", "símbolo solar", "cósmico", "astronómicos", "astronómico", 
    "Ex Libris", "EX LIBRIS", "marca personal", "marca de impresor", 
    "emblema decorativo", "ornamento tipográfico", "colofón", "alegórica", 
    "femeninas", "andrógina"
  ];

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
        Sistema de Eliminación de Marcas de Agua
      </Typography>

      {/* Sección 1: Descripción del Sistema */}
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
            <Typography variant="h6">¿Cómo Funciona el Sistema?</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Se desarrolló un **código inteligente** que elimina automáticamente las descripciones de marcas de agua 
            de los archivos JSON. El sistema funciona mediante la detección de **palabras clave específicas** 
            en las descripciones.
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
                  Detección por Palabras Clave
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  El sistema utiliza un diccionario con palabras específicas relacionadas con marcas de agua
                </Typography>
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
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Rango de Coincidencias
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Se requiere que coincidan entre 3 a 4 palabras del diccionario para considerar una descripción como marca de agua
                </Typography>
              </Box>
            </Grid>
          </Grid>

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
              Ver Diccionario Completo
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Resultados de las Pruebas */}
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
            <TrendingUpIcon />
            <Typography variant="h6">Resultados de las Pruebas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Se realizaron **tres pruebas exhaustivas** para evaluar la efectividad del sistema 
            de eliminación de marcas de agua en diferentes escenarios.
          </Typography>

          {/* Prueba 1 */}
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              mt: 3,
              textAlign: 'center'
            }}
          >
            {datosPruebas.prueba1.nombre}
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
                  Efectividad
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={datosPruebas.prueba1.efectividad}
                    size={80}
                    thickness={4}
                    sx={{ color: '#14b8a6' }}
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
                      sx={{ color: '#14b8a6' }}
                    >
                      {datosPruebas.prueba1.efectividad.toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Elementos originales: {datosPruebas.prueba1.elementosOriginales}<br/>
                  Elementos eliminados: {datosPruebas.prueba1.elementosEliminados}<br/>
                  Elementos conservados: {datosPruebas.prueba1.elementosConservados}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Descripción de la Prueba
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  {datosPruebas.prueba1.descripcion}
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Prueba 2 */}
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              mt: 4,
              textAlign: 'center'
            }}
          >
            {datosPruebas.prueba2.nombre}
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
                  Efectividad
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={datosPruebas.prueba2.efectividad}
                    size={80}
                    thickness={4}
                    sx={{ color: '#14b8a6' }}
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
                      sx={{ color: '#14b8a6' }}
                    >
                      {datosPruebas.prueba2.efectividad.toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Elementos originales: {datosPruebas.prueba2.elementosOriginales}<br/>
                  Elementos eliminados: {datosPruebas.prueba2.elementosEliminados}<br/>
                  Elementos conservados: {datosPruebas.prueba2.elementosConservados}
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Descripción de la Prueba
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  {datosPruebas.prueba2.descripcion}
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Prueba 3 */}
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              mt: 4,
              textAlign: 'center'
            }}
          >
            {datosPruebas.prueba3.nombre}
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #f87171' : '1px solid #dc2626',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Efectividad General
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={datosPruebas.prueba3.efectividad}
                    size={80}
                    thickness={4}
                    sx={{ color: '#f87171' }}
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
                      sx={{ color: '#f87171' }}
                    >
                      {datosPruebas.prueba3.efectividad.toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Elementos originales: {datosPruebas.prueba3.elementosOriginales}<br/>
                  Elementos eliminados: {datosPruebas.prueba3.elementosEliminados}<br/>
                  Elementos conservados: {datosPruebas.prueba3.elementosConservados}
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
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Efectividad Solo Marcas
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={datosPruebas.prueba3.efectividadSoloMarcas}
                    size={80}
                    thickness={4}
                    sx={{ color: '#f87171' }}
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
                      sx={{ color: '#f87171' }}
                    >
                      {datosPruebas.prueba3.efectividadSoloMarcas.toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Considerando solo JSON con marcas de agua
                </Typography>
              </Box>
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
              Análisis de Resultados
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Prueba 1**: 100% de efectividad con datos controlados<br/>
              • **Prueba 2**: 98.95% de efectividad con mezcla de descripciones<br/>
              • **Prueba 3**: 82.39% general, 38.30% solo marcas de agua<br/>
              • **El sistema funciona mejor** con descripciones claras de marcas de agua<br/>
              • **Necesita mejora** para casos complejos o ambiguos
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 3: Observaciones y Mejoras */}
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
            ? 'linear-gradient(90deg, #dc2626 0%, #ef4444 100%)'
            : 'linear-gradient(90deg, #dc2626 0%, #ef4444 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <WarningIcon />
            <Typography variant="h6">Observaciones y Mejoras Propuestas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Basándose en los resultados de las pruebas, se identificaron **áreas de mejora** 
            para optimizar el sistema de eliminación de marcas de agua.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #f87171' : '1px solid #dc2626',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Enfoque en Diccionario
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Mejorar el diccionario en lugar de aumentar el rango de coincidencias
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #f87171' : '1px solid #dc2626',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Palabras del Museo Nacional
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Agregar palabras clave específicas de las descripciones del Museo Nacional
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #f87171' : '1px solid #dc2626',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Eliminar Palabras Generales
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Remover palabras que puedan aparecer en descripciones correctas
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#7f1d1d' : '#fef2f2', 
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
              Próximos Pasos
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Refinar el diccionario** con palabras más específicas<br/>
              • **Analizar descripciones del Museo Nacional** para identificar patrones únicos<br/>
              • **Eliminar términos generales** que causan falsos positivos<br/>
              • **Implementar pruebas adicionales** con diferentes tipos de contenido<br/>
              • **Optimizar el algoritmo** para mejorar la precisión en casos complejos
            </Typography>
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
              Diccionario de Palabras Clave para Marcas de Agua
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
              Palabras Clave Utilizadas
            </Typography>
            
            <Typography 
              variant="body2" 
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
            >
              El sistema detecta marcas de agua cuando encuentra entre 3-4 palabras de este diccionario en una descripción:
            </Typography>
            
            <Box sx={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: 1,
              maxHeight: '400px',
              overflowY: 'auto'
            }}>
              {diccionarioMarcasAgua.map((palabra, index) => (
                <Chip
                  key={index}
                  label={palabra}
                  variant="outlined"
                  sx={{ 
                    bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                    borderColor: darkMode === 1 ? '#404040' : '#e2e8f0',
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                />
              ))}
            </Box>
            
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
                Información del Diccionario
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Total de palabras**: {diccionarioMarcasAgua.length} términos<br/>
                • **Categorías incluidas**: Elementos decorativos, símbolos astronómicos, marcas personales<br/>
                • **Rango de coincidencias**: 3-4 palabras para activar la eliminación<br/>
                • **Objetivo**: Identificar descripciones específicas de marcas de agua en documentos históricos
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default EliminacionMarcasAgua; 