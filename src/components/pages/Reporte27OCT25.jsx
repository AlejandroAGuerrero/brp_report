import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Button, Modal, IconButton, Grid, CircularProgress } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CompareIcon from '@mui/icons-material/Compare';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CodeIcon from '@mui/icons-material/Code';
import ErrorIcon from '@mui/icons-material/Error';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte27OCT25 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openDeepseekModal, setOpenDeepseekModal] = useState(false);
  const [openQwenModal, setOpenQwenModal] = useState(false);

  // Datos del modelo Qwen3-VL-32B
  const qwenPrueba = {
    modelo: "Qwen3-VL-32B",
    empresa: "Alibaba",
    paginas: [
      { numero: 1, efectividad: 100, color: "#10b981" },
      { numero: 2, efectividad: 100, color: "#10b981" },
      { numero: 3, efectividad: 100, color: "#10b981" },
      { numero: 4, efectividad: 100, color: "#10b981" },
      { numero: 5, efectividad: 100, color: "#10b981" }
    ],
    promedioEfectividad: 100
  };

  // Datos de los modelos Gemma
  const gemmaPrueba = {
    empresa: "Google",
    modelos: [
      { nombre: "gemma-3-4b-it", efectividad: 0, color: "#ef4444" },
      { nombre: "gemma-3-27b-it", efectividad: 0, color: "#ef4444" }
    ],
    problemas: [
      "Omisión constante de palabras",
      "Problemas con orden de columnas"
    ]
  };

  // Datos del modelo Deepseek OCR
  const deepseekPrueba = {
    modelo: "Deepseek OCR",
    prompts: [
      { 
        nombre: "Free OCR", 
        descripcion: "Devuelve únicamente el texto detectado sin etiquetas de imagen",
        efectividad: 60, 
        color: "#f59e0b" 
      },
      { 
        nombre: "Nativo sin Grounding", 
        descripcion: "Prompt nativo sin capacidades de grounding",
        efectividad: 60, 
        color: "#f59e0b" 
      },
      { 
        nombre: "Nativo por Defecto", 
        descripcion: "Prompt nativo estándar del modelo",
        efectividad: 80, 
        color: "#22c55e" 
      }
    ],
    promedioEfectividad: 66.67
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
        Evaluación de Modelos Alternativos - 27 Octubre 2025
      </Typography>

      {/* Sección 1: Modelo Qwen3-VL-32B - Resultados Perfectos */}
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
            ? 'linear-gradient(90deg, #059669 0%, #10b981 100%)' 
            : 'linear-gradient(90deg, #059669 0%, #10b981 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CheckCircleIcon />
            <Typography variant="h6">Modelo Qwen3-VL-32B - Resultados Perfectos</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Qwen3-VL-32B de Alibaba** es un modelo especializado en funciones de visión, ideal para tareas de OCR. 
            Las pruebas se realizaron en el chat debido a problemas para crear cuenta en la plataforma de Alibaba.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            {qwenPrueba.paginas.map((pagina, index) => (
              <Grid item xs={12} sm={6} md={2.4} key={index}>
                <Box sx={{ 
                  p: 3, 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdf4',
                  borderRadius: 2,
                  border: darkMode === 1 ? '1px solid #404040' : '1px solid #86efac',
                  textAlign: 'center'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                  >
                    Página {pagina.numero}
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                    <CircularProgress
                      variant="determinate"
                      value={pagina.efectividad}
                      size={80}
                      thickness={4}
                      sx={{ color: pagina.color }}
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
                        sx={{ color: pagina.color }}
                      >
                        {pagina.efectividad}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#86efac' : '#059669' }}
                  >
                    Perfecto
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#064e3b' : '#f0fdf4', 
            borderLeft: darkMode === 1 ? '4px solid #10b981' : '4px solid #059669',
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
              Análisis del Modelo Qwen3-VL-32B
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Efectividad perfecta** en todas las páginas probadas (100%)<br/>
              • **Especializado en visión** lo que beneficia las tareas de OCR<br/>
              • **Desarrollado por Alibaba** con enfoque en procesamiento visual<br/>
              • **Limitación**: Pruebas realizadas en chat por problemas de acceso a plataforma<br/>
              • **Potencial**: Excelente candidato para transcripción si se logra acceso a API
            </Typography>
          </Box>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#134e4a' : '#ecfdf5', 
            borderLeft: darkMode === 1 ? '4px solid #14b8a6' : '4px solid #10b981',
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
              Características Destacadas
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **100% de precisión** en reconocimiento de texto<br/>
              • **Manejo correcto de guiones** y saltos de línea<br/>
              • **Procesamiento de columnas** sin errores<br/>
              • **Consistencia** en todas las páginas probadas<br/>
              • **Especialización** en tareas de visión y OCR
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<VisibilityIcon />}
              onClick={() => setOpenQwenModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#059669' : '#059669',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#047857' : '#047857' 
                }
              }}
            >
              Ver detalles del modelo
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Modelo Gemma de Google - Resultados Nulos */}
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
            <ErrorIcon />
            <Typography variant="h6">Modelo Gemma de Google - Resultados Nulos</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Modelos Gemma de Google** probados con resultados completamente insatisfactorios. 
            Ambas versiones mostraron 0% de efectividad en las tareas de OCR.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            {gemmaPrueba.modelos.map((modelo, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Box sx={{ 
                  p: 3, 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                  borderRadius: 2,
                  border: darkMode === 1 ? '1px solid #404040' : '1px solid #fecaca',
                  textAlign: 'center'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                  >
                    {modelo.nombre}
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                    <CircularProgress
                      variant="determinate"
                      value={100}
                      size={80}
                      thickness={4}
                      sx={{ color: darkMode === 1 ? '#404040' : '#e5e7eb' }}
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
                        sx={{ color: modelo.color }}
                      >
                        {modelo.efectividad}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                  >
                    Completamente inefectivo
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#7f1d1d' : '#fef2f2', 
            borderLeft: darkMode === 1 ? '4px solid #ef4444' : '4px solid #dc2626',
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
              Problemas Identificados
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Omisión constante de palabras** en el texto transcrito<br/>
              • **Problemas con orden de columnas** al procesar páginas<br/>
              • **0% de efectividad** en ambos modelos probados<br/>
              • **No apto para OCR** en su estado actual<br/>
              • **Descartado para el proyecto** debido a resultados nulos
            </Typography>
          </Box>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#991b1b' : '#fee2e2', 
            borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #fca5a5',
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
              • **gemma-3-4b-it**: Modelo pequeño con 0% de efectividad<br/>
              • **gemma-3-27b-it**: Modelo grande también con 0% de efectividad<br/>
              • **Sin mejora con tamaño**: Aumentar parámetros no mejoró resultados<br/>
              • **Conclusión**: Modelos Gemma no están optimizados para OCR<br/>
              • **Recomendación**: No utilizar para tareas de transcripción
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 3: Modelo Deepseek OCR - Comparación de Prompts */}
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
            ? 'linear-gradient(90deg, #7c3aed 0%, #a855f7 100%)'
            : 'linear-gradient(90deg, #7c3aed 0%, #a855f7 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CodeIcon />
            <Typography variant="h6">Modelo Deepseek OCR - Comparación de Prompts</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Deepseek OCR** fue evaluado con diferentes prompts de su documentación oficial, 
            mostrando variaciones significativas en efectividad según el prompt utilizado.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            {deepseekPrueba.prompts.map((prompt, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Box sx={{ 
                  p: 3, 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : prompt.efectividad >= 80 ? '#f0fdf4' : '#fef3c7',
                  borderRadius: 2,
                  border: darkMode === 1 
                    ? '1px solid #404040' 
                    : prompt.efectividad >= 80 ? '1px solid #86efac' : '1px solid #fde68a',
                  textAlign: 'center',
                  minHeight: 320
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                  >
                    {prompt.nombre}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#b0b0b0' : 'text.secondary',
                      mb: 2,
                      minHeight: 40
                    }}
                  >
                    {prompt.descripcion}
                  </Typography>
                  <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                    <CircularProgress
                      variant="determinate"
                      value={prompt.efectividad}
                      size={80}
                      thickness={4}
                      sx={{ color: prompt.color }}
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
                        sx={{ color: prompt.color }}
                      >
                        {prompt.efectividad}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography 
                    variant="body2" 
                    sx={{ color: prompt.color }}
                  >
                    {prompt.efectividad >= 80 ? 'Bueno' : 'Moderado'}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#581c87' : '#f3e8ff', 
            borderLeft: darkMode === 1 ? '4px solid #a855f7' : '4px solid #7c3aed',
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
              Análisis de Prompts de Deepseek
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Prompt Nativo por Defecto** obtuvo mejor resultado con 80%<br/>
              • **Free OCR y Nativo sin Grounding** empatados con 60%<br/>
              • **Promedio general** de 66.67% de efectividad<br/>
              • **Variación significativa** según el prompt utilizado<br/>
              • **El prompt correcto** es crucial para maximizar rendimiento
            </Typography>
          </Box>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#4c1d95' : '#ede9fe', 
            borderLeft: darkMode === 1 ? '4px solid #8b5cf6' : '4px solid #a78bfa',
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
              Comparación de Prompts
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Typography 
                  variant="body2" 
                  fontWeight="bold"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                >
                  Free OCR (60%):
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  Solo texto sin formato<br/>
                  Limpio pero básico<br/>
                  Sin contexto adicional
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography 
                  variant="body2" 
                  fontWeight="bold"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                >
                  Sin Grounding (60%):
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  Sin anclaje espacial<br/>
                  Resultados similares<br/>
                  Efectividad moderada
                </Typography>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography 
                  variant="body2" 
                  fontWeight="bold"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                >
                  Nativo por Defecto (80%):
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  Mejor rendimiento<br/>
                  Configuración óptima<br/>
                  Recomendado
                </Typography>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<CodeIcon />}
              onClick={() => setOpenDeepseekModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#7c3aed' : '#7c3aed',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#6d28d9' : '#6d28d9' 
                }
              }}
            >
              Ver análisis detallado
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección 4: Análisis Comparativo Global */}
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
            ? 'linear-gradient(90deg, #0891b2 0%, #06b6d4 100%)'
            : 'linear-gradient(90deg, #0891b2 0%, #06b6d4 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CompareIcon />
            <Typography variant="h6">Análisis Comparativo Global</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Resumen comparativo** de todos los modelos evaluados en esta fase de pruebas, 
            identificando fortalezas, debilidades y recomendaciones finales.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdf4',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #10b981' : '2px solid #059669',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Mejor Modelo
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#10b981' }}
                >
                  Qwen3-VL-32B
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  100% de efectividad
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f3e8ff',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #a855f7' : '2px solid #7c3aed',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Alternativa Viable
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#a855f7' }}
                >
                  Deepseek OCR
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  80% de efectividad
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #ef4444' : '2px solid #dc2626',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Descartados
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#ef4444' }}
                >
                  Gemma
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  0% de efectividad
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#164e63' : '#ecfeff', 
            borderLeft: darkMode === 1 ? '4px solid #06b6d4' : '4px solid #0891b2',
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
              Ranking de Efectividad
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              1. **Qwen3-VL-32B (Alibaba)** - 100% - Excelente<br/>
              2. **Deepseek OCR (Nativo)** - 80% - Bueno<br/>
              3. **Deepseek OCR (Free OCR)** - 60% - Moderado<br/>
              4. **Deepseek OCR (Sin Grounding)** - 60% - Moderado<br/>
              5. **Gemma-3-4b-it** - 0% - Descartado<br/>
              6. **Gemma-3-27b-it** - 0% - Descartado
            </Typography>
          </Box>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#0c4a6e' : '#e0f2fe', 
            borderLeft: darkMode === 1 ? '4px solid #0ea5e9' : '4px solid #0284c7',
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
              Conclusiones y Recomendaciones
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Qwen3-VL-32B es el mejor modelo** con resultados perfectos (100%)<br/>
              • **Prioridad**: Conseguir acceso a API de Alibaba para Qwen3-VL-32B<br/>
              • **Deepseek OCR puede ser alternativa** con 80% usando prompt nativo<br/>
              • **Modelos Gemma descartados** por completa inefectividad (0%)<br/>
              • **Importancia del prompt**: Deepseek muestra variación de 20% según prompt usado<br/>
              • **Siguiente paso**: Evaluar costos y accesibilidad de Qwen3-VL-32B
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Modal de Detalles del Modelo Qwen */}
      <Modal
        open={openQwenModal}
        onClose={() => setOpenQwenModal(false)}
        aria-labelledby="modal-qwen"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-qwen">
              Detalles del Modelo Qwen3-VL-32B
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenQwenModal(false)}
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
              Información del Modelo
            </Typography>
            
            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
              p: 3,
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
              mb: 3
            }}>
              <Typography 
                variant="body1" 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 2 }}
              >
                <strong>Desarrollador:</strong> Alibaba Cloud
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 2 }}
              >
                <strong>Especialización:</strong> Procesamiento de Visión y Lenguaje
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 2 }}
              >
                <strong>Tamaño:</strong> 32 mil millones de parámetros
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 2 }}
              >
                <strong>Enfoque:</strong> Tareas multimodales (visión + lenguaje)
              </Typography>
            </Box>
            
            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#064e3b' : '#f0fdf4', 
              borderLeft: darkMode === 1 ? '4px solid #10b981' : '4px solid #059669',
              p: 3,
              borderRadius: '0 8px 8px 0',
              mb: 3
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Ventajas Identificadas
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Precisión perfecta** en reconocimiento de texto (100%)<br/>
                • **Especializado en visión** lo que beneficia OCR<br/>
                • **Manejo correcto** de guiones divisores<br/>
                • **Procesamiento adecuado** de columnas múltiples<br/>
                • **Consistencia** en diferentes tipos de páginas<br/>
                • **Arquitectura multimodal** optimizada para imagen+texto
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#7c2d12' : '#fef2f2', 
              borderLeft: darkMode === 1 ? '4px solid #f97316' : '4px solid #ea580c',
              p: 3,
              borderRadius: '0 8px 8px 0'
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Limitaciones Actuales
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Acceso limitado**: Problemas para crear cuenta en plataforma<br/>
                • **Pruebas en chat**: No se pudo probar vía API<br/>
                • **Escalabilidad desconocida**: No se conocen costos ni límites<br/>
                • **Documentación**: Información limitada en español<br/>
                • **Integración**: Pendiente evaluar facilidad de integración con sistema actual
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Modal de Análisis Detallado Deepseek */}
      <Modal
        open={openDeepseekModal}
        onClose={() => setOpenDeepseekModal(false)}
        aria-labelledby="modal-deepseek"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-deepseek">
              Análisis Detallado de Deepseek OCR
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenDeepseekModal(false)}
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
              Comparación Detallada de Prompts
            </Typography>
            
            <Grid container spacing={3} sx={{ mt: 2 }}>
              {deepseekPrueba.prompts.map((prompt, index) => (
                <Grid item xs={12} key={index}>
                  <Paper sx={{ 
                    p: 3, 
                    bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                    border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
                  }}>
                    <Typography 
                      variant="h6" 
                      gutterBottom
                      sx={{ color: prompt.color }}
                    >
                      {prompt.nombre} - {prompt.efectividad}%
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                    >
                      {prompt.descripcion}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <Box sx={{ 
                          bgcolor: darkMode === 1 ? '#1a1a1a' : '#e5e7eb', 
                          borderRadius: 1,
                          overflow: 'hidden'
                        }}>
                          <Box
                            sx={{
                              width: `${prompt.efectividad}%`,
                              bgcolor: prompt.color,
                              height: 24,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'flex-end',
                              pr: 1,
                              transition: 'width 0.3s ease'
                            }}
                          >
                            <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
                              {prompt.efectividad}%
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
            
            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#581c87' : '#f3e8ff', 
              borderLeft: darkMode === 1 ? '4px solid #a855f7' : '4px solid #7c3aed',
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
                Recomendaciones para Deepseek OCR
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Usar el prompt nativo por defecto** para mejor rendimiento (80%)<br/>
                • **Prompts Free OCR y sin Grounding** son alternativas si se necesita formato específico<br/>
                • **Diferencia de 20%** entre mejor y peor prompt es significativa<br/>
                • **Optimización del prompt** puede mejorar aún más los resultados<br/>
                • **Viable como alternativa** si no se consigue acceso a Qwen3-VL-32B<br/>
                • **Evaluar costos** en comparación con otros modelos disponibles
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#1f2937' : '#f3f4f6', 
              borderLeft: darkMode === 1 ? '4px solid #6b7280' : '4px solid #9ca3af',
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
                Próximos Pasos con Deepseek
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                1. **Probar optimizaciones** del prompt nativo para aumentar efectividad<br/>
                2. **Evaluar costos** de procesamiento para 550,000 páginas<br/>
                3. **Realizar pruebas** con mayor volumen de páginas<br/>
                4. **Comparar con Gemini 2.5** en términos de costo-beneficio<br/>
                5. **Documentar mejores prácticas** para uso del modelo
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte27OCT25;
