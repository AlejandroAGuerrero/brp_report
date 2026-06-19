import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Button, Modal, IconButton, Grid, CircularProgress } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CompareIcon from '@mui/icons-material/Compare';
import WarningIcon from '@mui/icons-material/Warning';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CodeIcon from '@mui/icons-material/Code';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte13OCT25 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openPromptModal, setOpenPromptModal] = useState(false);
  const [openComparacionModal, setOpenComparacionModal] = useState(false);

  // Datos de la primera prueba
  const primeraPrueba = {
    libro: "Libro de 40 páginas",
    modelos: [
      { nombre: "Gemini 2.0", efectividad: 42.50, color: "#ef4444" },
      { nombre: "Gemini 2.0 lite", efectividad: 45.00, color: "#f97316" },
      { nombre: "Gemini 2.5", efectividad: 50.00, color: "#eab308" },
      { nombre: "Gemini 2.5 lite", efectividad: 22.50, color: "#dc2626" }
    ]
  };

  // Datos de la segunda prueba con nuevo prompt
  const segundaPrueba = {
    libro: "Mismo libro de 40 páginas",
    prompt: "ROL y TAREA: Eres un Transcriptor Experto y tu única tarea es replicar fielmente el texto de la página que se adjuntará, transformándolo en texto digital limpio y continuo.",
    modelos: [
      { nombre: "Gemini 2.0", efectividad: 47.50, color: "#ef4444", mejora: 5.00 },
      { nombre: "Gemini 2.0 lite", efectividad: 77.50, color: "#22c55e", mejora: 32.50 },
      { nombre: "Gemini 2.5", efectividad: 92.50, color: "#10b981", mejora: 42.50 },
      { nombre: "Gemini 2.5 lite", efectividad: 25.00, color: "#dc2626", mejora: 2.50 }
    ]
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
        Pruebas de Modelos Gemini - 13 Octubre 2025
      </Typography>

      {/* Sección 1: Primera Prueba - Resultados Bajos */}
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
            <Typography variant="h6">Primera Prueba - Resultados Bajos</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Descontinuación del modelo Gemini 1.5** llevó a realizar pruebas con los nuevos modelos disponibles. 
            Se procesó un libro de 40 páginas con resultados por debajo de las expectativas.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            {primeraPrueba.modelos.map((modelo, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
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
                      value={modelo.efectividad}
                      size={80}
                      thickness={4}
                      sx={{ color: modelo.color }}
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
                        {modelo.efectividad.toFixed(1)}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#f87171' : '#dc2626' }}
                  >
                    Resultado insatisfactorio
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
              Análisis de la Primera Prueba
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Resultados insatisfactorios** en todos los modelos (22.5% - 50%)<br/>
              • **Gemini 2.5** obtuvo el mejor resultado con 50% de efectividad<br/>
              • **Gemini 2.5 lite** mostró el peor rendimiento con 22.5%<br/>
              • **Necesidad de optimización** del prompt para mejorar resultados
            </Typography>
          </Box>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#991b1b' : '#fef2f2', 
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
              Principales Errores Identificados
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Guiones divisores por silabeo** se transcriben incorrectamente<br/>
              • **Saltos de línea artificiales** interrumpen el flujo de lectura<br/>
              • **Impacto en embeddings** debido a fragmentación del texto<br/>
              • **Pérdida de contexto semántico** en palabras divididas<br/>
              • **Dificultad para procesamiento** posterior del texto transcrito
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Segunda Prueba - Nuevo Prompt */}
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
            ? 'linear-gradient(90deg, #0d9488 0%, #14b8a6 100%)'
            : 'linear-gradient(90deg, #0d9488 0%, #14b8a6 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <AutoFixHighIcon />
            <Typography variant="h6">Segunda Prueba - Prompt Optimizado</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Nuevo prompt especializado** diseñado para mejorar la transcripción de textos históricos, 
            con reglas específicas para eliminación de guiones y procesamiento de columnas.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            {segundaPrueba.modelos.map((modelo, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Box sx={{ 
                  p: 3, 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : modelo.efectividad > 70 ? '#f0fdf4' : '#fef2f2',
                  borderRadius: 2,
                  border: darkMode === 1 
                    ? '1px solid #404040' 
                    : modelo.efectividad > 70 ? '1px solid #22c55e' : '1px solid #fecaca',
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
                      value={modelo.efectividad}
                      size={80}
                      thickness={4}
                      sx={{ color: modelo.color }}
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
                        {modelo.efectividad.toFixed(1)}%
                      </Typography>
                    </Box>
                  </Box>
                  <Typography 
                    variant="body2" 
                    sx={{ color: modelo.color }}
                  >
                    Mejora: +{modelo.mejora.toFixed(1)}%
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#134e4a' : '#f0fdfa', 
            borderLeft: darkMode === 1 ? '4px solid #14b8a6' : '4px solid #0d9488',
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
              Resultados de la Segunda Prueba
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Gemini 2.5** alcanzó 92.5% de efectividad (+42.5% de mejora)<br/>
              • **Gemini 2.0 lite** mejoró significativamente a 77.5% (+32.5%)<br/>
              • **Gemini 2.0** mostró mejora moderada a 47.5% (+5%)<br/>
              • **Gemini 2.5 lite** mantuvo bajo rendimiento con 25% (+2.5%)<br/>
              • **El prompt optimizado** demostró ser crucial para el rendimiento
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<CodeIcon />}
              onClick={() => setOpenPromptModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#0d9488' : '#0d9488',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#115e59' : '#0f766e' 
                }
              }}
            >
              Ver prompt completo
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Sección 3: Análisis Comparativo */}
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
            <CompareIcon />
            <Typography variant="h6">Análisis Comparativo</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Comparación detallada** entre los resultados de ambas pruebas, 
            destacando las mejoras obtenidas con el prompt optimizado.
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
                  Mejora Promedio
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#10b981' }}
                >
                  +20.6%
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Incremento promedio en efectividad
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
                  Mejor Modelo
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#10b981' }}
                >
                  Gemini 2.5
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  92.5% de efectividad
                </Typography>
              </Box>
            </Grid>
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
              Conclusiones del Análisis
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **El prompt es fundamental** para el rendimiento de los modelos<br/>
              • **Gemini 2.5** es el modelo más efectivo para transcripción<br/>
              • **Gemini 2.0 lite** mostró la mayor mejora relativa (+32.5%)<br/>
              • **La optimización del prompt** puede duplicar la efectividad<br/>
              • **Recomendación**: Usar Gemini 2.5 con prompt optimizado
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<TrendingUpIcon />}
              onClick={() => setOpenComparacionModal(true)}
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

      {/* Sección 4: Propuestas de Solución */}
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
            <CodeIcon />
            <Typography variant="h6">Propuestas de Solución</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Dos enfoques propuestos** para resolver los problemas de transcripción identificados, 
            enfocándose en la limpieza de guiones divisores y saltos de línea artificiales.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdfa',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #10b981' : '2px solid #059669',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Propuesta 1: Red Neuronal
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#10b981' }}
                >
                  🧠
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                >
                  Entrenamiento especializado para limpieza de texto
                </Typography>
                <Box sx={{ textAlign: 'left', mt: 2 }}>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                  >
                    <strong>Proceso:</strong>
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                  >
                    • Definir modelo base (Gemini 2.5)<br/>
                    • Generar transcripciones de entrenamiento<br/>
                    • Crear dataset de limpieza<br/>
                    • Entrenar red neuronal especializada<br/>
                    • Validar resultados de limpieza
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef3c7',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #f59e0b' : '2px solid #d97706',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Propuesta 2: Código Python
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#f59e0b' }}
                >
                  🐍
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                >
                  Limpieza automatizada con procesamiento de texto
                </Typography>
                <Box sx={{ textAlign: 'left', mt: 2 }}>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                  >
                    <strong>Proceso:</strong>
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                  >
                    • Detectar guiones divisores<br/>
                    • Unir palabras fragmentadas<br/>
                    • Eliminar saltos de línea artificiales<br/>
                    • Preservar párrafos originales<br/>
                    • Validar coherencia del texto
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#064e3b' : '#f0fdfa', 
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
              Comparación de Propuestas
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography 
                  variant="body2" 
                  fontWeight="bold"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                >
                  Red Neuronal - Ventajas:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  • Aprendizaje adaptativo<br/>
                  • Mejora continua<br/>
                  • Manejo de casos complejos<br/>
                  • Escalabilidad
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography 
                  variant="body2" 
                  fontWeight="bold"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                >
                  Código Python - Ventajas:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  • Implementación rápida<br/>
                  • Control total del proceso<br/>
                  • Menor costo computacional<br/>
                  • Fácil mantenimiento
                </Typography>
              </Grid>
            </Grid>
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
              Recomendación
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              **Implementar ambas soluciones de forma complementaria**: comenzar con código Python para 
              limpieza básica y posteriormente desarrollar una red neuronal para casos más complejos. 
              Esto garantiza una solución robusta y escalable para el procesamiento de textos históricos.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 5: Análisis de Costos */}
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
            ? 'linear-gradient(90deg, #7c2d12 0%, #ea580c 100%)'
            : 'linear-gradient(90deg, #7c2d12 0%, #ea580c 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <TrendingUpIcon />
            <Typography variant="h6">Análisis de Costos por Modelo</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Análisis económico** de los diferentes modelos Gemini considerando el volumen total de páginas 
            a procesar (550,000 páginas) con un promedio de 578 tokens de entrada y 1,070 tokens de salida.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={6}>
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
                  Gemini 2.0
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#ef4444' }}
                >
                  $267.19
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                >
                  Costo total para 550k páginas
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Entrada: $0.10/1M • Salida: $0.40/1M
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdf4',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #22c55e' : '2px solid #16a34a',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Gemini 2.0 lite
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#22c55e' }}
                >
                  $200.39
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                >
                  Costo total para 550k páginas
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Entrada: $0.075/1M • Salida: $0.30/1M
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef3c7',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #f59e0b' : '2px solid #d97706',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Gemini 2.5
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#f59e0b' }}
                >
                  $1,566.62
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                >
                  Costo total para 550k páginas
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Entrada: $0.30/1M • Salida: $2.50/1M
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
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
                  Gemini 2.5 lite
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#ef4444' }}
                >
                  $267.19
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 2 }}
                >
                  Costo total para 550k páginas
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  Entrada: $0.10/1M • Salida: $0.40/1M
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#7c2d12' : '#fef2f2', 
            borderLeft: darkMode === 1 ? '4px solid #ea580c' : '4px solid #dc2626',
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
              Análisis de Costos
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography 
                  variant="body2" 
                  fontWeight="bold"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                >
                  Modelo más económico:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  <strong>Gemini 2.0 lite</strong> - $200.39<br/>
                  Ahorro del 25% vs Gemini 2.0
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography 
                  variant="body2" 
                  fontWeight="bold"
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 1 }}
                >
                  Modelo más costoso:
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  <strong>Gemini 2.5</strong> - $1,566.62<br/>
                  7.8x más caro que Gemini 2.0 lite
                </Typography>
              </Grid>
            </Grid>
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
              Recomendación Económica
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              **Gemini 2.0 lite** ofrece la mejor relación costo-beneficio con $200.39 para 550,000 páginas, 
              manteniendo un 77.5% de efectividad. **Gemini 2.5** solo se justifica si se requiere la máxima 
              precisión (92.5%) a pesar de su costo 7.8 veces mayor.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Modal del Prompt Completo */}
      <Modal
        open={openPromptModal}
        onClose={() => setOpenPromptModal(false)}
        aria-labelledby="modal-prompt"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-prompt">
              Prompt Optimizado para Transcripción
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPromptModal(false)}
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
              Prompt Especializado para Transcripción de Textos Históricos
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
                sx={{ 
                  color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                  fontFamily: 'monospace',
                  whiteSpace: 'pre-line'
                }}
              >
{`ROL y TAREA: Eres un Transcriptor Experto y tu única tarea es replicar fielmente el texto de la página que se adjuntará, transformándolo en texto digital limpio y continuo.

REGLAS DE PROCESAMIENTO (Limpieza y Normalización):

1. Eliminación de Guiones Divisorios: __IMPORTANTE: Transcribe las palabras de forma completa, sin guiones al final de línea o guiones de silabeo.__ Si una palabra está dividida (ej. "Indulgen-cia"), __debes unirlas y eliminar el guion__ para formar una palabra continua (ej. "Indulgencia").

2. Omisión Estricta: Omite *solo* los siguientes elementos:
   * Números de página, encabezados o pies de página.
   * Marcas de agua o cualquier texto de fondo.

3. Flujo de Lectura:
   * Sigue el orden natural de lectura de izquierda a derecha y de arriba abajo.
   * Si hay columnas, procesa primero una columna completa antes de pasar a la siguiente.
   * Mantén los saltos de párrafo originales.

4. Formato de Salida:
   * El texto debe ser formal, fluido y natural, como si fuera una transcripción humana.
   * Si no se encuentra texto legible en la imagen, devuelve una respuesta vacía.

SALIDA: Proporciona únicamente el texto transcrito. No añadas ningún comentario, encabezado o explicación.`}
              </Typography>
            </Box>
            
            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#134e4a' : '#f0fdfa', 
              borderLeft: darkMode === 1 ? '4px solid #14b8a6' : '4px solid #0d9488',
              p: 3,
              borderRadius: '0 8px 8px 0'
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Características del Prompt Optimizado
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Rol específico**: Transcriptor Experto con tarea clara<br/>
                • **Reglas detalladas**: Eliminación de guiones y procesamiento de columnas<br/>
                • **Instrucciones precisas**: Flujo de lectura y formato de salida<br/>
                • **Optimización**: Enfoque en textos históricos y transcripción digital<br/>
                • **Resultado**: Mejora significativa en todos los modelos probados
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>

      {/* Modal de Análisis Comparativo */}
      <Modal
        open={openComparacionModal}
        onClose={() => setOpenComparacionModal(false)}
        aria-labelledby="modal-comparacion"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-comparacion">
              Análisis Comparativo Detallado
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
              Comparación de Resultados por Modelo
            </Typography>
            
            <Grid container spacing={3} sx={{ mt: 2 }}>
              {segundaPrueba.modelos.map((modelo, index) => {
                const primeraEfectividad = primeraPrueba.modelos[index].efectividad;
                const mejora = modelo.mejora;
                return (
                  <Grid item xs={12} md={6} key={index}>
                    <Paper sx={{ 
                      p: 3, 
                      bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                      border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
                    }}>
                      <Typography 
                        variant="h6" 
                        gutterBottom
                        sx={{ color: modelo.color, textAlign: 'center' }}
                      >
                        {modelo.nombre}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Box sx={{ textAlign: 'center', flex: 1 }}>
                          <Typography variant="h4" sx={{ color: '#ef4444' }}>
                            {primeraEfectividad.toFixed(1)}%
                          </Typography>
                          <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                            Primera prueba
                          </Typography>
                        </Box>
                        <Box sx={{ textAlign: 'center', flex: 1 }}>
                          <Typography variant="h4" sx={{ color: modelo.color }}>
                            {modelo.efectividad.toFixed(1)}%
                          </Typography>
                          <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                            Segunda prueba
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ 
                        bgcolor: mejora > 20 ? '#dcfce7' : mejora > 10 ? '#fef3c7' : '#fecaca',
                        p: 2,
                        borderRadius: 1,
                        textAlign: 'center'
                      }}>
                        <Typography 
                          variant="h6" 
                          sx={{ color: mejora > 20 ? '#166534' : mejora > 10 ? '#92400e' : '#991b1b' }}
                        >
                          +{mejora.toFixed(1)}% mejora
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                );
              })}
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
                Recomendaciones Finales
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Gemini 2.5** es la opción recomendada para transcripción (92.5%)<br/>
                • **Gemini 2.0 lite** ofrece buena relación costo-beneficio (77.5%)<br/>
                • **El prompt optimizado** es esencial para obtener buenos resultados<br/>
                • **Evitar Gemini 2.5 lite** debido a su bajo rendimiento (25%)<br/>
                • **Implementar el prompt especializado** en todos los procesos de transcripción
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte13OCT25;
