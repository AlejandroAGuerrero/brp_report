import React, { useContext } from 'react';
import { Box, Typography, Paper, Stack, Chip, Grid, Divider } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import BuildIcon from '@mui/icons-material/Build';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte4JUN25 = () => {
  const { darkMode } = useContext(ThemeContext);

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
        Actualización de la API de BARPE - 4 Junio 2025
      </Typography>

      {/* Sección de Modificaciones en la API */}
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
            ? 'linear-gradient(90deg, #1a4731 0%, #166534 100%)' 
            : 'linear-gradient(90deg, #16a34a 0%, #22c55e 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CodeIcon />
            <Typography variant="h6">Modificaciones en la API de BARPE</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            variant="h5"
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#4ade80' : '#16a34a',
              fontWeight: 'bold',
              textAlign: 'center',
              mb: 3
            }}
          >
            Mejoras de Modularización y Especificidad de Modelos
          </Typography>

          <Box sx={{ mb: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <SettingsIcon color="primary" />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Archivo .env
              </Typography>
            </Stack>
            <Box sx={{ 
              p: 2,
              ml: 4,
              bgcolor: darkMode === 1 ? '#1f2937' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #e2e8f0'
            }}>
              <Typography 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Se agregaron variables de entorno para determinar un modelo diferente para cada proceso:
              </Typography>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f1f5f9',
                borderRadius: 2,
                mt: 1,
                fontFamily: 'monospace'
              }}>
                <Typography sx={{ color: darkMode === 1 ? '#4ade80' : '#16a34a' }}>
                  • MODELO_OCR: Para el reconocimiento óptico de caracteres<br/>
                  • MODELO_IDENTIFICACION: Para la identificación de elementos visuales<br/>
                  • MODELO_DESCRIPCION: Para la generación de descripciones detalladas
                </Typography>
              </Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  mt: 1,
                  color: darkMode === 1 ? '#b0b0b0' : 'text.secondary',
                  fontStyle: 'italic'
                }}
              >
                Esta modificación permite utilizar modelos específicos y optimizados para cada tarea.
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <BuildIcon color="primary" />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Archivo libro_controller.py
              </Typography>
            </Stack>
            <Box sx={{ 
              p: 2,
              ml: 4,
              bgcolor: darkMode === 1 ? '#1f2937' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #e2e8f0'
            }}>
              <Typography 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Se declararon todos los modelos al inicio del controlador:
              </Typography>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f1f5f9',
                borderRadius: 2,
                mt: 1,
                fontFamily: 'monospace'
              }}>
                <Typography sx={{ color: darkMode === 1 ? '#93c5fd' : '#3b82f6' }}>
                  • Inicialización de modelos desde variables de entorno<br/>
                  • Definición clara de los diferentes contextos de uso<br/>
                  • Estructuración modular para facilitar la escalabilidad
                </Typography>
              </Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  mt: 1,
                  color: darkMode === 1 ? '#b0b0b0' : 'text.secondary',
                  fontStyle: 'italic'
                }}
              >
                Esta mejora permite una gestión más organizada de los modelos y sus dependencias.
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <CodeIcon color="primary" />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Archivo gemini_service.py
              </Typography>
            </Stack>
            <Box sx={{ 
              p: 2,
              ml: 4,
              bgcolor: darkMode === 1 ? '#1f2937' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #e2e8f0'
            }}>
              <Typography 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Se modificó la forma en que se reciben los modelos en cada método:
              </Typography>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f1f5f9',
                borderRadius: 2,
                mt: 1,
                fontFamily: 'monospace'
              }}>
                <Typography sx={{ color: darkMode === 1 ? '#c4b5fd' : '#8b5cf6' }}>
                  • Cada método ahora recibe específicamente el modelo que debe utilizar<br/>
                  • Se implementó un sistema de inyección de dependencias para los modelos<br/>
                  • Refactorización para utilizar cada modelo en su respectiva función
                </Typography>
              </Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  mt: 1,
                  color: darkMode === 1 ? '#b0b0b0' : 'text.secondary',
                  fontStyle: 'italic'
                }}
              >
                Estos cambios permiten una mayor flexibilidad y especificidad en el uso de cada modelo de IA.
              </Typography>
            </Box>
          </Box>

          <Box sx={{ 
            p: 3, 
            bgcolor: darkMode === 1 ? '#064e3b' : '#ecfdf5',
            borderRadius: 2,
            mt: 3,
            border: darkMode === 1 ? '1px solid #10b981' : '1px solid #059669',
          }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
              <CheckCircleIcon sx={{ color: darkMode === 1 ? '#4ade80' : '#16a34a', fontSize: 28 }} />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Implementación Exitosa
              </Typography>
            </Stack>
            
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit', ml: 4 }}
            >
              • Se integró el nuevo prompt optimizado que mejora la detección de marcas de agua<br/>
              • Se realizaron pruebas locales exhaustivas con diversos escenarios de uso<br/>
              • Los tres integrantes del equipo revisaron y validaron el funcionamiento<br/>
              • Se verificó que los cambios no afectaran la compatibilidad con sistemas existentes
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Chip 
                label="Funcionamiento exitoso ✓" 
                color="success"
                size="medium"
                sx={{ 
                  fontSize: '1rem', 
                  py: 2.5,
                  px: 1
                }} 
              />
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Nueva sección: Comparación de precios Gemini 1.5 vs 2.0 */}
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
            ? 'linear-gradient(90deg, #1e3a8a 0%, #3b82f6 100%)' 
            : 'linear-gradient(90deg, #1e40af 0%, #3b82f6 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <MonetizationOnIcon />
            <Typography variant="h6">Comparación de Precios: Gemini 1.5 vs 2.0</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            variant="h5"
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#60a5fa' : '#1e40af',
              fontWeight: 'bold',
              textAlign: 'center',
              mb: 3
            }}
          >
            Análisis de Costos para Procesamiento del Acervo
          </Typography>

          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#1f2937' : '#f0f9ff',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #3b82f6' : '1px solid #3b82f6',
                height: '100%'
              }}>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: darkMode === 1 ? '#60a5fa' : '#2563eb',
                    textAlign: 'center',
                    mb: 2
                  }}
                >
                  Gemini 1.5 Flash
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                    Precios Base:
                  </Typography>
                  <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mt: 1 }}>
                    <strong>Input:</strong>
                  </Typography>
                  <Typography sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', ml: 2 }}>
                    • $0.075 por 1M tokens (≤128K tokens)<br/>
                    • $0.15 por 1M tokens ({'>'}128K tokens)
                  </Typography>
                  <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mt: 1 }}>
                    <strong>Output:</strong>
                  </Typography>
                  <Typography sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', ml: 2 }}>
                    • $0.30 por 1M tokens (≤128K tokens)<br/>
                    • $0.60 por 1M tokens ({'>'}128K tokens)
                  </Typography>
                </Box>

                <Divider sx={{ my: 2, borderColor: darkMode === 1 ? '#374151' : '#e2e8f0' }} />

                <Box sx={{ 
                  p: 2, 
                  bgcolor: darkMode === 1 ? '#0f172a' : '#eff6ff',
                  borderRadius: 2,
                  mt: 2
                }}>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ color: darkMode === 1 ? '#60a5fa' : '#2563eb' }}>
                    Costo Estimado (550,000 páginas):
                  </Typography>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={6}>
                      <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                        <strong>Entrada:</strong>
                      </Typography>
                      <Typography sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                        897,325,000 tokens × $0.075/1M
                      </Typography>
                      <Typography variant="h6" sx={{ color: darkMode === 1 ? '#60a5fa' : '#2563eb', mt: 1 }}>
                        $67.30
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                        <strong>Salida:</strong>
                      </Typography>
                      <Typography sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                        179,465,000 tokens × $0.30/1M
                      </Typography>
                      <Typography variant="h6" sx={{ color: darkMode === 1 ? '#60a5fa' : '#2563eb', mt: 1 }}>
                        $53.84
                      </Typography>
                    </Grid>
                  </Grid>
                  <Typography variant="h5" fontWeight="bold" sx={{ color: darkMode === 1 ? '#60a5fa' : '#2563eb', mt: 2, textAlign: 'center' }}>
                    Total: $121.14
                  </Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#1f2937' : '#f0f9ff',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #3b82f6' : '1px solid #3b82f6',
                height: '100%'
              }}>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: darkMode === 1 ? '#60a5fa' : '#2563eb',
                    textAlign: 'center',
                    mb: 2
                  }}
                >
                  Gemini 2.0 Flash
                </Typography>
                
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                    Precios Base:
                  </Typography>
                  <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mt: 1 }}>
                    <strong>Input:</strong>
                  </Typography>
                  <Typography sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', ml: 2 }}>
                    • $0.10 por 1M tokens (todos los contextos)
                  </Typography>
                  <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mt: 1 }}>
                    <strong>Output:</strong>
                  </Typography>
                  <Typography sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', ml: 2 }}>
                    • $0.40 por 1M tokens
                  </Typography>
                </Box>

                <Divider sx={{ my: 2, borderColor: darkMode === 1 ? '#374151' : '#e2e8f0' }} />

                <Box sx={{ 
                  p: 2, 
                  bgcolor: darkMode === 1 ? '#0f172a' : '#eff6ff',
                  borderRadius: 2,
                  mt: 2
                }}>
                  <Typography variant="subtitle1" fontWeight="bold" sx={{ color: darkMode === 1 ? '#60a5fa' : '#2563eb' }}>
                    Costo Estimado (550,000 páginas):
                  </Typography>
                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={6}>
                      <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                        <strong>Entrada:</strong>
                      </Typography>
                      <Typography sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                        897,325,000 tokens × $0.10/1M
                      </Typography>
                      <Typography variant="h6" sx={{ color: darkMode === 1 ? '#60a5fa' : '#2563eb', mt: 1 }}>
                        $89.73
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                        <strong>Salida:</strong>
                      </Typography>
                      <Typography sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                        179,465,000 tokens × $0.40/1M
                      </Typography>
                      <Typography variant="h6" sx={{ color: darkMode === 1 ? '#60a5fa' : '#2563eb', mt: 1 }}>
                        $71.79
                      </Typography>
                    </Grid>
                  </Grid>
                  <Typography variant="h5" fontWeight="bold" sx={{ color: darkMode === 1 ? '#60a5fa' : '#2563eb', mt: 2, textAlign: 'center' }}>
                    Total: $161.52
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            p: 3, 
            bgcolor: darkMode === 1 ? '#0f3460' : '#f0f7ff', 
            borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #3b82f6',
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
              <CompareArrowsIcon sx={{ color: darkMode === 1 ? '#60a5fa' : '#3b82f6', fontSize: 28 }} />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Análisis Comparativo
              </Typography>
            </Stack>
            
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit', ml: 4 }}
            >
              • El costo total de Gemini 1.5 Flash es <strong>$121.14</strong> vs <strong>$161.52</strong> de Gemini 2.0 Flash<br/>
              • Gemini 1.5 Flash es aproximadamente <strong>25% más económico</strong> para este volumen de procesamiento<br/>
              • El ahorro total para el procesamiento de las 550,000 páginas sería de <strong>$40.38</strong><br/>
              • Los cálculos se basan en un promedio de 1,631.5 tokens por página con una estimación de salida del 20%
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Chip 
                label="Gemini 1.5 Flash recomendado por costo-beneficio ✓" 
                color="primary"
                size="medium"
                sx={{ 
                  fontSize: '1rem', 
                  py: 2.5,
                  px: 1
                }} 
              />
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte4JUN25; 