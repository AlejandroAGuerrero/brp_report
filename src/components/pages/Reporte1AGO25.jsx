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

const Reporte1AGO25 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openComparacionModal, setOpenComparacionModal] = useState(false);
  const [openErroresModal, setOpenErroresModal] = useState(false);
  const [openMarcasAguaModal, setOpenMarcasAguaModal] = useState(false);
  const [openPrompt1Modal, setOpenPrompt1Modal] = useState(false);
  const [openPrompt2Modal, setOpenPrompt2Modal] = useState(false);

  // Datos de Gemini 1.5 vs TensorFlow
  const resultadosGeminiVsTensorFlow = {
    gemini15: {
      nombre: "Gemini 1.5",
      aciertos: 228,
      total: 300,
      efectividad: 76.00,
      categorias: {
        conTextoYImagen: { total: 99, aciertos: 98, efectividad: 98.99 },
        sinNada: { total: 12, aciertos: 5, efectividad: 41.67 },
        soloImagen: { total: 53, aciertos: 8, efectividad: 15.09 },
        soloTexto: { total: 136, aciertos: 117, efectividad: 86.03 }
      }
    },
    tensorflow: {
      nombre: "TensorFlow (Red Neuronal)",
      aciertos: 273,
      total: 300,
      efectividad: 91.00,
      categorias: {
        conTextoYImagen: { total: 99, aciertos: 87, efectividad: 87.88 },
        sinNada: { total: 12, aciertos: 12, efectividad: 100.00 },
        soloImagen: { total: 53, aciertos: 43, efectividad: 81.13 },
        soloTexto: { total: 136, aciertos: 131, efectividad: 96.32 }
      }
    }
  };

  // Datos de Modelo 2.5 Flash vs 2.5 Lite
  const resultadosModelo25 = {
    flash25Prompt1: {
      nombre: "Gemini 2.5 Flash (Prompt 1)",
      aciertos: 63,
      total: 76,
      efectividad: 82.89,
      erroresMarcasAgua: 12,
      erroresDivision: 1
    },
    lite25Prompt1: {
      nombre: "Gemini 2.5 Lite (Prompt 1)",
      aciertos: 52,
      total: 76,
      efectividad: 68.42,
      erroresMarcasAgua: 14,
      erroresDescripciones: 5,
      erroresDivision: 2
    },
    flash25Prompt2: {
      nombre: "Gemini 2.5 Flash (Prompt 2)",
      aciertos: 65,
      total: 76,
      efectividad: 85.52,
      erroresMarcasAgua: 8,
      erroresDivision: 1
    },
    lite25Prompt2: {
      nombre: "Gemini 2.5 Lite (Prompt 2)",
      aciertos: 49,
      total: 76,
      efectividad: 64.47,
      erroresMarcasAgua: 14,
      erroresDescripciones: 8,
      erroresDivision: 2
    }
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
        Comparación de Modelos - 1 Agosto 2025
      </Typography>

      {/* Sección 1: Gemini 1.5 vs TensorFlow */}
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
            <CompareIcon />
            <Typography variant="h6">Gemini 1.5 vs TensorFlow</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Comparación directa** entre el modelo Gemini 1.5 y nuestra red neuronal TensorFlow, 
            evaluando la efectividad en la clasificación de diferentes tipos de contenido.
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
                  Gemini 1.5
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={resultadosGeminiVsTensorFlow.gemini15.efectividad}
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
                      {resultadosGeminiVsTensorFlow.gemini15.efectividad.toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                >
                  {resultadosGeminiVsTensorFlow.gemini15.aciertos}/{resultadosGeminiVsTensorFlow.gemini15.total} aciertos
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
                  TensorFlow (Red Neuronal)
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={resultadosGeminiVsTensorFlow.tensorflow.efectividad}
                    size={100}
                    thickness={4}
                    sx={{ color: '#10b981' }}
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
                      sx={{ color: '#10b981' }}
                    >
                      {resultadosGeminiVsTensorFlow.tensorflow.efectividad.toFixed(1)}%
                    </Typography>
                  </Box>
                </Box>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }}
                >
                  {resultadosGeminiVsTensorFlow.tensorflow.aciertos}/{resultadosGeminiVsTensorFlow.tensorflow.total} aciertos
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Análisis por Categorías */}
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              mt: 4,
              textAlign: 'center'
            }}
          >
            Análisis de Precisión por Categoría
          </Typography>

          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={12} md={3}>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0f9ff',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #0ea5e9',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="subtitle2" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Con Texto y Con Imagen
                </Typography>
                <Typography 
                  variant="h6" 
                  sx={{ color: '#0ea5e9' }}
                >
                  {resultadosGeminiVsTensorFlow.gemini15.categorias.conTextoYImagen.total}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Total clasificados
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#60a5fa' }}
                  >
                    Gemini: {resultadosGeminiVsTensorFlow.gemini15.categorias.conTextoYImagen.efectividad.toFixed(2)}%
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#10b981' }}
                  >
                    TensorFlow: {resultadosGeminiVsTensorFlow.tensorflow.categorias.conTextoYImagen.efectividad.toFixed(2)}%
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={3}>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fefce8',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #eab308',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="subtitle2" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Sin Nada
                </Typography>
                <Typography 
                  variant="h6" 
                  sx={{ color: '#eab308' }}
                >
                  {resultadosGeminiVsTensorFlow.gemini15.categorias.sinNada.total}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Total clasificados
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#60a5fa' }}
                  >
                    Gemini: {resultadosGeminiVsTensorFlow.gemini15.categorias.sinNada.efectividad.toFixed(2)}%
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#10b981' }}
                  >
                    TensorFlow: {resultadosGeminiVsTensorFlow.tensorflow.categorias.sinNada.efectividad.toFixed(2)}%
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={3}>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #ef4444',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="subtitle2" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Solo Imagen
                </Typography>
                <Typography 
                  variant="h6" 
                  sx={{ color: '#ef4444' }}
                >
                  {resultadosGeminiVsTensorFlow.gemini15.categorias.soloImagen.total}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Total clasificados
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#60a5fa' }}
                  >
                    Gemini: {resultadosGeminiVsTensorFlow.gemini15.categorias.soloImagen.efectividad.toFixed(2)}%
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#10b981' }}
                  >
                    TensorFlow: {resultadosGeminiVsTensorFlow.tensorflow.categorias.soloImagen.efectividad.toFixed(2)}%
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={3}>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdf4',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #22c55e',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="subtitle2" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Solo Texto
                </Typography>
                <Typography 
                  variant="h6" 
                  sx={{ color: '#22c55e' }}
                >
                  {resultadosGeminiVsTensorFlow.gemini15.categorias.soloTexto.total}
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Total clasificados
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#60a5fa' }}
                  >
                    Gemini: {resultadosGeminiVsTensorFlow.gemini15.categorias.soloTexto.efectividad.toFixed(2)}%
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: '#10b981' }}
                  >
                    TensorFlow: {resultadosGeminiVsTensorFlow.tensorflow.categorias.soloTexto.efectividad.toFixed(2)}%
                  </Typography>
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
              Conclusiones de la Comparación
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **TensorFlow supera a Gemini 1.5** por 15 puntos porcentuales (91.00% vs 76.00%)<br/>
              • **Gemini 1.5 destaca** en páginas "con texto y con imagen" (98.99% vs 87.88%)<br/>
              • **TensorFlow es superior** en categorías "sin nada" (100% vs 41.67%) y "solo imagen" (81.13% vs 15.09%)<br/>
              • **Ambos modelos** tienen buen rendimiento en "solo texto" (96.32% vs 86.03%)
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Modelo 2.5 Flash vs 2.5 Lite */}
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
            <Typography variant="h6">Modelo 2.5 Flash vs 2.5 Lite</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Análisis comparativo** entre las versiones Flash y Lite del modelo Gemini 2.5, 
            evaluando el impacto de diferentes prompts en su rendimiento.
          </Typography>

          {/* Prompt 1 */}
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              mt: 3,
              textAlign: 'center'
            }}
          >
            Resultados con Prompt 1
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
                  Gemini 2.5 Flash
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={resultadosModelo25.flash25Prompt1.efectividad}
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
                      {resultadosModelo25.flash25Prompt1.efectividad.toFixed(1)}%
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
                  {resultadosModelo25.flash25Prompt1.aciertos}/{resultadosModelo25.flash25Prompt1.total} aciertos
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                >
                  {resultadosModelo25.flash25Prompt1.erroresMarcasAgua} marcas de agua, {resultadosModelo25.flash25Prompt1.erroresDivision} división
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
                  Gemini 2.5 Lite
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={resultadosModelo25.lite25Prompt1.efectividad}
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
                      {resultadosModelo25.lite25Prompt1.efectividad.toFixed(1)}%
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
                  {resultadosModelo25.lite25Prompt1.aciertos}/{resultadosModelo25.lite25Prompt1.total} aciertos
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                >
                  {resultadosModelo25.lite25Prompt1.erroresMarcasAgua} marcas de agua, {resultadosModelo25.lite25Prompt1.erroresDescripciones} descripciones, {resultadosModelo25.lite25Prompt1.erroresDivision} divisiones
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Prompt 2 */}
          <Typography 
            variant="h6" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              mt: 4,
              textAlign: 'center'
            }}
          >
            Resultados con Prompt 2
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
                  Gemini 2.5 Flash
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={resultadosModelo25.flash25Prompt2.efectividad}
                    size={80}
                    thickness={4}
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
                      variant="h6" 
                      component="div" 
                      sx={{ color: '#2dd4bf' }}
                    >
                      {resultadosModelo25.flash25Prompt2.efectividad.toFixed(1)}%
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
                  {resultadosModelo25.flash25Prompt2.aciertos}/{resultadosModelo25.flash25Prompt2.total} aciertos
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                >
                  {resultadosModelo25.flash25Prompt2.erroresMarcasAgua} marcas de agua, {resultadosModelo25.flash25Prompt2.erroresDivision} división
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
                  Gemini 2.5 Lite
                </Typography>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                  <CircularProgress
                    variant="determinate"
                    value={resultadosModelo25.lite25Prompt2.efectividad}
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
                      {resultadosModelo25.lite25Prompt2.efectividad.toFixed(1)}%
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
                  {resultadosModelo25.lite25Prompt2.aciertos}/{resultadosModelo25.lite25Prompt2.total} aciertos
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                >
                  {resultadosModelo25.lite25Prompt2.erroresMarcasAgua} marcas de agua, {resultadosModelo25.lite25Prompt2.erroresDescripciones} descripciones, {resultadosModelo25.lite25Prompt2.erroresDivision} divisiones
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
              • **Flash 2.5 supera consistentemente** a Lite 2.5 en ambos prompts<br/>
              • **Mejora con Prompt 2**: Flash 2.5 mejora de 82.89% a 85.52% (+2.63%)<br/>
              • **Lite 2.5 empeora** con Prompt 2: de 68.42% a 64.47% (-3.95%)<br/>
              • **Errores de marcas de agua** se reducen en Flash 2.5 con Prompt 2 (de 12 a 8)<br/>
              • **Lite 2.5 mantiene** 14 errores de marcas de agua en ambos prompts
            </Typography>
          </Box>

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
                bgcolor: darkMode === 1 ? '#0f766e' : '#0d9488',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#115e59' : '#0f766e' 
                }
              }}
            >
              Ver comparación detallada
            </Button>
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
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Resumen de Efectividad por Modelo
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
                    Gemini 1.5
                  </Typography>
                  <Typography variant="h4" sx={{ color: '#60a5fa', textAlign: 'center' }}>
                    76.00%
                  </Typography>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', textAlign: 'center' }}>
                    228/300 aciertos
                  </Typography>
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
                    sx={{ color: '#10b981', textAlign: 'center' }}
                  >
                    TensorFlow
                  </Typography>
                  <Typography variant="h4" sx={{ color: '#10b981', textAlign: 'center' }}>
                    91.00%
                  </Typography>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', textAlign: 'center' }}>
                    273/300 aciertos
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mt: 4 }}
            >
              Comparación 2.5 Flash vs 2.5 Lite
            </Typography>
            
            <Grid container spacing={3} sx={{ mt: 2 }}>
              {Object.entries(resultadosModelo25).map(([key, modelo], index) => (
                <Grid item xs={12} md={6} key={key}>
                  <Paper sx={{ 
                    p: 3, 
                    bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                    border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
                  }}>
                    <Typography 
                      variant="h6" 
                      gutterBottom
                      sx={{ 
                        color: key.includes('flash') ? '#14b8a6' : '#f87171',
                        textAlign: 'center'
                      }}
                    >
                      {modelo.nombre}
                    </Typography>
                    
                    <Typography variant="h4" sx={{ 
                      color: key.includes('flash') ? '#14b8a6' : '#f87171',
                      textAlign: 'center'
                    }}>
                      {modelo.efectividad.toFixed(1)}%
                    </Typography>
                    
                    <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', textAlign: 'center' }}>
                      {modelo.aciertos}/{modelo.total} aciertos
                    </Typography>
                    
                    <Box sx={{ mt: 2 }}>
                      <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                        <strong>Errores marcas de agua:</strong> {modelo.erroresMarcasAgua}
                      </Typography>
                      {modelo.erroresDescripciones && (
                        <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                          <strong>Descripciones erróneas:</strong> {modelo.erroresDescripciones}
                        </Typography>
                      )}
                      <Typography variant="body2" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                        <strong>Divisiones innecesarias:</strong> {modelo.erroresDivision}
                      </Typography>
                    </Box>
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
                Conclusiones Generales
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **TensorFlow es el modelo más efectivo** con 91.00% de precisión<br/>
                • **Flash 2.5 supera consistentemente** a Lite 2.5 en todos los escenarios<br/>
                • **Prompt 2 mejora Flash 2.5** pero empeora Lite 2.5<br/>
                • **Errores de marcas de agua** son el problema más común en todos los modelos<br/>
                • **Gemini 1.5 tiene fortalezas** en páginas con texto e imagen combinados
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte1AGO25;
