import React, { useContext } from 'react';
import { Box, Typography, Paper, Stack, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import ComputerIcon from '@mui/icons-material/Computer';
import SpeedIcon from '@mui/icons-material/Speed';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Reporte13NOV25 = () => {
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
        Reporte Técnico - 13 Noviembre 2025
      </Typography>

      {/* Sección 1: Máquinas y Tarjetas */}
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
            ? 'linear-gradient(90deg, #1e40af 0%, #3b82f6 100%)' 
            : 'linear-gradient(90deg, #1e40af 0%, #3b82f6 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ComputerIcon />
            <Typography variant="h6">Máquinas y Tarjetas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          {/* Tesla V100 */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              Tesla V100
            </Typography>

            <Box sx={{ 
              display: 'flex',
              gap: 2,
              flexWrap: 'wrap',
              mb: 2
            }}>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  6 CPU
                </Typography>
              </Box>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  23GB RAM
                </Typography>
              </Box>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  16GB GPU VRAM
                </Typography>
              </Box>
            </Box>

          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 2 }}
          >
            Esta GPU fue seleccionada como punto de partida para las pruebas iniciales del proyecto. El objetivo 
            principal era familiarizarse con el proceso de instalación y configuración del modelo DeepseekOCR utilizando 
            los ejemplos proporcionados en la documentación oficial. Sin embargo, durante las pruebas se identificó una 
            limitación crítica: la capacidad de **16GB de VRAM** resultó insuficiente para cargar y ejecutar el modelo 
            de manera efectiva, imposibilitando el procesamiento de las páginas en formato .png
          </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#7f1d1d' : '#fef2f2', 
              borderLeft: darkMode === 1 ? '4px solid #ef4444' : '4px solid #dc2626',
              p: 2,
              borderRadius: '0 8px 8px 0'
            }}>
              <Typography 
                variant="subtitle2" 
                fontWeight="bold" 
                sx={{ color: darkMode === 1 ? '#fca5a5' : '#dc2626', mb: 0.5 }}
              >
                ⚠️ NOTA:
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: darkMode === 1 ? '#fca5a5' : '#dc2626' }}
              >
                Esta máquina no fue posible la instalación de DeepseekOCR
              </Typography>
            </Box>
          </Box>

          {/* RTX A6000 */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              RTX A6000
            </Typography>

            <Box sx={{ 
              display: 'flex',
              gap: 2,
              flexWrap: 'wrap',
              mb: 2
            }}>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  10 CPU
                </Typography>
              </Box>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  60GB RAM
                </Typography>
              </Box>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  48GB GPU VRAM
                </Typography>
              </Box>
            </Box>

          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Tras los resultados obtenidos con la Tesla V100, se optó por esta tarjeta con una capacidad significativamente 
            mayor de **48GB de VRAM**. Esta configuración permitió cargar exitosamente el modelo DeepseekOCR y realizar 
            pruebas de procesamiento de documentos. Los resultados fueron positivos, logrando procesar las páginas en 
            formato .png de manera efectiva y estableciendo un punto de referencia para comparaciones de rendimiento 
            con otras configuraciones de hardware.
          </Typography>
          </Box>

          {/* A100 40GB */}
          <Box>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              A100 40GB
            </Typography>

            <Box sx={{ 
              display: 'flex',
              gap: 2,
              flexWrap: 'wrap',
              mb: 2
            }}>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  22 CPU
                </Typography>
              </Box>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  120GB RAM
                </Typography>
              </Box>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                px: 2,
                py: 1,
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #404040' : '1px solid #bfdbfe'
              }}>
                <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                  40GB GPU VRAM
                </Typography>
              </Box>
            </Box>

          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Esta GPU representa la configuración más robusta y equilibrada de las tres evaluadas. Con **40GB de VRAM**, 
            **22 CPUs** y **120GB de RAM**, la A100 ofrece los recursos computacionales óptimos para ejecutar el modelo 
            DeepseekOCR de manera eficiente. Durante las pruebas, esta tarjeta demostró el mejor rendimiento en términos 
            de velocidad de procesamiento y estabilidad del sistema. Es la opción recomendada para ambientes de producción 
            donde se requiere procesar grandes volúmenes de documentos de manera confiable y con tiempos de respuesta 
            consistentes.
          </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Métodos de Procesamiento */}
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
            <SpeedIcon />
            <Typography variant="h6">Métodos de Procesamiento (Vllm y Transformers)</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 3 }}
          >
            Para la implementación y ejecución de los modelos de DeepseekOCR es necesario el uso de 
            librerías como Transformers y Vllm.
          </Typography>

          {/* Transformers */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              Transformers
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              El método Transformers es la librería de HuggingFace que proporciona la interfaz para cargar, 
              configurar y ejecutar modelos de Deep Learning entre ellos DeepseekOCR.
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Es el método estándar para trabajar con modelos pre-entrenados, proporciona clases necesarias 
              para cargar el modelo y preprocesar imágenes y prompts de texto.
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Se utiliza típicamente para la inferencia offline o para el fine-tuning.
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#581c87' : '#f3e8ff', 
              borderLeft: darkMode === 1 ? '4px solid #a855f7' : '4px solid #7c3aed',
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
                Ventajas
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Facilidad de uso**: Documentación extensa y comunidad activa<br/>
                • **Compatibilidad amplia**: Funciona con múltiples frameworks y plataformas<br/>
                • **Soporte completo**: Compatible con la mayoría de modelos de Deep Learning<br/>
                • **Flexibilidad**: Permite personalización detallada del proceso de inferencia
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#7f1d1d' : '#fef2f2', 
              borderLeft: darkMode === 1 ? '4px solid #ef4444' : '4px solid #dc2626',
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
                Desventajas
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Menor rendimiento**: Velocidad de inferencia más lenta comparado con vLLM<br/>
                • **Uso ineficiente de memoria**: No optimiza la caché KV de manera efectiva<br/>
                • **Throughput limitado**: Menor capacidad para procesar lotes grandes simultáneamente<br/>
                • **Escalabilidad**: Dificultades para mantener baja latencia bajo alta carga
              </Typography>
            </Box>
          </Box>

          {/* vLLM */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              vLLM
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Es un motor de servicio y aceleración que implementa técnicas avanzadas como PagedAttention 
              para gestionar de manera eficiente la memoria de la GPU, especialmente la caché de clave y 
              valor (KV cache) de la atención.
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Se utiliza principalmente para el servicio en línea (online serving) o la inferencia de alto 
              rendimiento, donde la latencia y el throughput (rendimiento) son críticos.
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#581c87' : '#f3e8ff', 
              borderLeft: darkMode === 1 ? '4px solid #a855f7' : '4px solid #7c3aed',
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
                Ventajas
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Rendimiento Superior**: Ofrece un rendimiento (velocidad y throughput) significativamente 
                mayor que la inferencia directa de Transformers, especialmente bajo carga o con lotes grandes<br/>
                • **Gestión de Memoria**: PagedAttention permite un uso mucho más eficiente de la memoria de la GPU<br/>
                • **Integración**: Es compatible con la API de OpenAI, lo que facilita su despliegue como un servicio web<br/>
                • **Optimización automática**: Ajusta dinámicamente los recursos según la carga de trabajo
              </Typography>
            </Box>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#7f1d1d' : '#fef2f2', 
              borderLeft: darkMode === 1 ? '4px solid #ef4444' : '4px solid #dc2626',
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
                Desventajas
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **Curva de aprendizaje**: Configuración más compleja que Transformers<br/>
                • **Compatibilidad limitada**: No todos los modelos son soportados de manera nativa<br/>
                • **Menos flexible**: Menor control sobre el proceso de inferencia comparado con Transformers<br/>
                • **Dependencias específicas**: Requiere configuración particular de hardware y software<br/>
                • **Documentación**: Menos recursos y ejemplos disponibles comparado con Transformers
              </Typography>
            </Box>
          </Box>

          {/* Comparación de Tiempos */}
          <Box sx={{ mb: 3 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 3,
                textAlign: 'center'
              }}
            >
              Comparación de Tiempos de Procesamiento
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', textAlign: 'center', mb: 4 }}
            >
              A continuación se muestran los tiempos de procesamiento de los 2 métodos en 2 equipos diferentes: 
              RTX A6000 y A100 40GB
            </Typography>

            <Grid container spacing={4}>
              {/* Gráfica RTX A6000 */}
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ 
                      color: darkMode === 1 ? '#a855f7' : '#7c3aed',
                      fontWeight: 'bold',
                      mb: 3,
                      textAlign: 'center'
                    }}
                  >
                    RTX A6000 - Tiempos de Procesamiento
                  </Typography>
                  
                  <Bar
                    data={{
                      labels: ['page_(1)', 'page_(41)', 'page_008', 'page_014', 'page_10014'],
                      datasets: [
                        {
                          label: 'Transformers',
                          data: [31.59, 24.93, 24.65, 22.08, 55.30],
                          backgroundColor: 'rgba(245, 158, 11, 0.8)',
                          borderColor: 'rgb(217, 119, 6)',
                          borderWidth: 2
                        },
                        {
                          label: 'Vllm',
                          data: [6.79, 3.68, 3.49, 3.29, 7.08],
                          backgroundColor: 'rgba(168, 85, 247, 0.8)',
                          borderColor: 'rgb(124, 58, 237)',
                          borderWidth: 2
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: true,
                      plugins: {
                        legend: {
                          position: 'top',
                          labels: {
                            color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                            font: {
                              size: 13,
                              weight: 'bold'
                            },
                            padding: 15
                          }
                        },
                        title: {
                          display: false
                        },
                        tooltip: {
                          backgroundColor: darkMode === 1 ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                          titleColor: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                          bodyColor: darkMode === 1 ? '#b0b0b0' : '#666',
                          borderColor: darkMode === 1 ? '#404040' : '#e2e8f0',
                          borderWidth: 1,
                          padding: 12,
                          callbacks: {
                            label: function(context) {
                              return context.dataset.label + ': ' + context.parsed.y + ' seg';
                            }
                          }
                        }
                      },
                      scales: {
                        y: {
                          beginAtZero: true,
                          title: {
                            display: true,
                            text: 'Tiempo (segundos)',
                            color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                            font: {
                              size: 12,
                              weight: 'bold'
                            }
                          },
                          ticks: {
                            color: darkMode === 1 ? '#b0b0b0' : '#666',
                            font: {
                              size: 11
                            }
                          },
                          grid: {
                            color: darkMode === 1 ? '#404040' : '#e5e7eb'
                          }
                        },
                        x: {
                          ticks: {
                            color: darkMode === 1 ? '#b0b0b0' : '#666',
                            font: {
                              size: 10
                            }
                          },
                          grid: {
                            display: false
                          }
                        }
                      }
                    }}
                  />
                </Box>
              </Grid>

              {/* Gráfica A100 40GB */}
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ 
                      color: darkMode === 1 ? '#a855f7' : '#7c3aed',
                      fontWeight: 'bold',
                      mb: 3,
                      textAlign: 'center'
                    }}
                  >
                    A100 40GB - Tiempos de Procesamiento
                  </Typography>
                  
                  <Bar
                    data={{
                      labels: ['page_(1)', 'page_(41)', 'page_008', 'page_014', 'page_10014'],
                      datasets: [
                        {
                          label: 'Transformers',
                          data: [29.71, 22.96, 20.57, 28.05, 51.91],
                          backgroundColor: 'rgba(245, 158, 11, 0.8)',
                          borderColor: 'rgb(217, 119, 6)',
                          borderWidth: 2
                        },
                        {
                          label: 'Vllm',
                          data: [5.91, 2.98, 3.00, 3.17, 7.37],
                          backgroundColor: 'rgba(168, 85, 247, 0.8)',
                          borderColor: 'rgb(124, 58, 237)',
                          borderWidth: 2
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: true,
                      plugins: {
                        legend: {
                          position: 'top',
                          labels: {
                            color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                            font: {
                              size: 13,
                              weight: 'bold'
                            },
                            padding: 15
                          }
                        },
                        title: {
                          display: false
                        },
                        tooltip: {
                          backgroundColor: darkMode === 1 ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                          titleColor: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                          bodyColor: darkMode === 1 ? '#b0b0b0' : '#666',
                          borderColor: darkMode === 1 ? '#404040' : '#e2e8f0',
                          borderWidth: 1,
                          padding: 12,
                          callbacks: {
                            label: function(context) {
                              return context.dataset.label + ': ' + context.parsed.y + ' seg';
                            }
                          }
                        }
                      },
                      scales: {
                        y: {
                          beginAtZero: true,
                          title: {
                            display: true,
                            text: 'Tiempo (segundos)',
                            color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                            font: {
                              size: 12,
                              weight: 'bold'
                            }
                          },
                          ticks: {
                            color: darkMode === 1 ? '#b0b0b0' : '#666',
                            font: {
                              size: 11
                            }
                          },
                          grid: {
                            color: darkMode === 1 ? '#404040' : '#e5e7eb'
                          }
                        },
                        x: {
                          ticks: {
                            color: darkMode === 1 ? '#b0b0b0' : '#666',
                            font: {
                              size: 10
                            }
                          },
                          grid: {
                            display: false
                          }
                        }
                      }
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Conclusión */}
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
              Conclusión
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              Los resultados demuestran que **vLLM ofrece tiempos de procesamiento significativamente menores** 
              en comparación con Transformers en ambos equipos, siendo hasta **4-7 veces más rápido** en la mayoría 
              de casos. Esto confirma la superioridad de vLLM para escenarios de producción donde el rendimiento es crítico.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 3: Pruebas de Estrés */}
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
            <SpeedIcon />
            <Typography variant="h6">Pruebas de Estrés</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 3 }}
          >
            Para evaluar la capacidad de procesamiento del sistema bajo cargas de trabajo reales, se implementó 
            una arquitectura de procesamiento concurrente junto con una interfaz de usuario optimizada.
          </Typography>

          {/* Descripción de la Arquitectura */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              Arquitectura del Sistema
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #3b82f6' : '2px solid #1e40af'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#60a5fa' : '#1e40af', fontWeight: 'bold' }}
                  >
                    🔧 API de Procesamiento
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                  >
                    Se desarrolló una API robusta capaz de procesar múltiples páginas de manera concurrente, 
                    optimizando el uso de recursos y minimizando los tiempos de espera mediante procesamiento paralelo.
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdf4',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #10b981' : '2px solid #059669'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#34d399' : '#059669', fontWeight: 'bold' }}
                  >
                    💻 Interfaz de Usuario
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                  >
                    Se implementó una interfaz intuitiva que permite a los usuarios adjuntar y subir múltiples 
                    imágenes simultáneamente. Las imágenes se envían en un único request a la API para iniciar 
                    el proceso de OCR con el modelo DeepseekOCR.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Configuración de Pruebas */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1e3a8a' : '#eff6ff', 
            borderLeft: darkMode === 1 ? '4px solid #3b82f6' : '4px solid #1e40af',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mb: 4
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              ⚙️ Configuración de las Pruebas
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Equipo utilizado**: A100 40GB<br/>
              • **Uso de GPU durante pruebas**: 65% - 70%<br/>
              • **Prompt utilizado**: Free-OCR<br/>
              • **Método de procesamiento**: vLLM (procesamiento concurrente)<br/>
              • **Tipo de carga**: Procesamiento simultáneo de múltiples páginas
            </Typography>
          </Box>

          {/* Resultados - Gráfica */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 3,
                textAlign: 'center'
              }}
            >
              Resultados de Procesamiento Concurrente
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
              p: 3,
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
              maxWidth: 800,
              margin: '0 auto'
            }}>
              <Bar
                data={{
                  labels: ['5 páginas', '10 páginas', '15 páginas', '100 páginas'],
                  datasets: [
                    {
                      label: 'Tiempo de Procesamiento',
                      data: [10.76, 15.95, 24.52, 180],
                      backgroundColor: [
                        'rgba(16, 185, 129, 0.8)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(239, 68, 68, 0.8)'
                      ],
                      borderColor: [
                        'rgb(5, 150, 105)',
                        'rgb(30, 64, 175)',
                        'rgb(217, 119, 6)',
                        'rgb(220, 38, 38)'
                      ],
                      borderWidth: 2
                    }
                  ]
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: true,
                  plugins: {
                    legend: {
                      display: false
                    },
                    title: {
                      display: false
                    },
                    tooltip: {
                      backgroundColor: darkMode === 1 ? 'rgba(30, 30, 30, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                      titleColor: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                      bodyColor: darkMode === 1 ? '#b0b0b0' : '#666',
                      borderColor: darkMode === 1 ? '#404040' : '#e2e8f0',
                      borderWidth: 1,
                      padding: 12,
                      callbacks: {
                        label: function(context) {
                          const value = context.parsed.y;
                          if (value >= 60) {
                            const minutes = Math.floor(value / 60);
                            const seconds = (value % 60).toFixed(2);
                            return `Tiempo: ${minutes} min ${seconds} seg`;
                          }
                          return `Tiempo: ${value} seg`;
                        }
                      }
                    }
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      title: {
                        display: true,
                        text: 'Tiempo (segundos)',
                        color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                        font: {
                          size: 13,
                          weight: 'bold'
                        }
                      },
                      ticks: {
                        color: darkMode === 1 ? '#b0b0b0' : '#666',
                        font: {
                          size: 11
                        },
                        callback: function(value) {
                          if (value >= 60) {
                            return Math.floor(value / 60) + ' min';
                          }
                          return value + ' seg';
                        }
                      },
                      grid: {
                        color: darkMode === 1 ? '#404040' : '#e5e7eb'
                      }
                    },
                    x: {
                      ticks: {
                        color: darkMode === 1 ? '#b0b0b0' : '#666',
                        font: {
                          size: 11,
                          weight: 'bold'
                        }
                      },
                      grid: {
                        display: false
                      }
                    }
                  }
                }}
              />
            </Box>
          </Box>

          {/* Tabla de Datos Detallados */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 2,
                textAlign: 'center'
              }}
            >
              Datos Detallados de Rendimiento
            </Typography>

            <TableContainer sx={{ 
              bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
            }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ 
                    bgcolor: darkMode === 1 ? '#dc2626' : '#ef4444'
                  }}>
                    <TableCell sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Cantidad de Páginas
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Tiempo Total
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Tiempo por Página
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Eficiencia
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[
                    { paginas: 5, tiempo: 10.76 },
                    { paginas: 10, tiempo: 15.95 },
                    { paginas: 15, tiempo: 24.52 },
                    { paginas: 100, tiempo: 180 }
                  ].map((row, index) => {
                    const tiempoPorPagina = (row.tiempo / row.paginas).toFixed(2);
                    const eficiencia = row.paginas <= 15 ? 'Excelente' : 'Buena';
                    const eficienciaColor = row.paginas <= 15 ? '#10b981' : '#3b82f6';
                    
                    return (
                      <TableRow 
                        key={index}
                        sx={{ 
                          bgcolor: index % 2 === 0 
                            ? (darkMode === 1 ? '#1e1e1e' : 'white')
                            : (darkMode === 1 ? '#2a2a2a' : '#f9fafb'),
                          '&:hover': {
                            bgcolor: darkMode === 1 ? '#404040' : '#f3f4f6'
                          }
                        }}
                      >
                        <TableCell sx={{ 
                          color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                          fontWeight: 'bold',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          {row.paginas} páginas
                        </TableCell>
                        <TableCell align="center" sx={{ 
                          color: darkMode === 1 ? '#60a5fa' : '#1e40af',
                          fontWeight: 'bold',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          {row.tiempo >= 60 
                            ? `${Math.floor(row.tiempo / 60)} min ${(row.tiempo % 60).toFixed(2)} seg`
                            : `${row.tiempo} seg`
                          }
                        </TableCell>
                        <TableCell align="center" sx={{ 
                          color: darkMode === 1 ? '#a855f7' : '#7c3aed',
                          fontWeight: 'bold',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          {tiempoPorPagina} seg
                        </TableCell>
                        <TableCell align="center" sx={{ 
                          color: eficienciaColor,
                          fontWeight: 'bold',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          {eficiencia}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Análisis de Resultados */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#064e3b' : '#f0fdf4', 
                borderLeft: darkMode === 1 ? '4px solid #10b981' : '4px solid #059669',
                p: 3,
                borderRadius: '0 8px 8px 0'
              }}>
                <Typography 
                  variant="subtitle1" 
                  fontWeight="bold" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  ✅ Puntos Destacados
                </Typography>
                <Typography
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  • **Escalabilidad demostrada**: El sistema maneja eficientemente desde 5 hasta 100 páginas<br/>
                  • **Uso optimizado de GPU**: Se mantiene en 65-70% durante todo el procesamiento<br/>
                  • **Tiempo por página consistente**: Promedio de ~2 segundos por página en lotes grandes
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#581c87' : '#f3e8ff', 
                borderLeft: darkMode === 1 ? '4px solid #a855f7' : '4px solid #7c3aed',
                p: 3,
                borderRadius: '0 8px 8px 0'
              }}>
                <Typography 
                  variant="subtitle1" 
                  fontWeight="bold" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  📊 Capacidad de Producción
                </Typography>
                <Typography
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  Con estos resultados, el sistema puede procesar aproximadamente:<br/>
                  • **~1,800 páginas por hora** con carga continua<br/>
                  • **~43,200 páginas por día** (24 horas)<br/>
                  • Manteniendo estabilidad y uso eficiente de recursos
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Conclusión */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1f2937' : '#f3f4f6', 
            borderLeft: darkMode === 1 ? '4px solid #6b7280' : '4px solid #9ca3af',
            p: 3,
            borderRadius: '0 8px 8px 0'
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              🎯 Conclusión de Pruebas de Estrés
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              El sistema demuestra una **excelente capacidad de procesamiento concurrente** con la configuración 
              A100 40GB y vLLM. El uso eficiente de GPU (65-70%) indica que hay **margen para escalar** aún más 
              el procesamiento. El prompt Free-OCR junto con la arquitectura de API concurrente proporciona 
              un balance óptimo entre velocidad y calidad para entornos de producción con grandes volúmenes de documentos.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 4: Precios */}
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
            <AttachMoneyIcon />
            <Typography variant="h6">Precios</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 3 }}
          >
            A la fecha de realización de este reporte estos son los precios por hora de uso:
          </Typography>

          {/* Precios por Hora */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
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
                  RTX A6000 (1 GPU)
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#10b981', mb: 1 }}
                >
                  $0.534
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  por hora
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#eff6ff',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #3b82f6' : '2px solid #1e40af',
                textAlign: 'center'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  A100 40GB (1 GPU)
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#3b82f6', mb: 1 }}
                >
                  $0.826
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  por hora
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Nota sobre Storage */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1e3a8a' : '#eff6ff', 
            borderLeft: darkMode === 1 ? '4px solid #3b82f6' : '4px solid #1e40af',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mb: 4
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              📦 Nota sobre Storage
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              Tomando en cuenta que se usa el storage de **50GB**, el cual mantiene el precio y no se reflejan 
              cambios en el costo. En caso de aumentar la capacidad de storage, se vería el precio afectado.
            </Typography>
          </Box>

          {/* Análisis de Costos - 8 Horas */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 3,
                textAlign: 'center'
              }}
            >
              Análisis de Costos - Jornada de 8 Horas
            </Typography>

            <TableContainer sx={{ 
              bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
            }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ 
                    bgcolor: darkMode === 1 ? '#059669' : '#10b981'
                  }}>
                    <TableCell sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Equipo
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Precio/Hora
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      8 Horas
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Storage (50GB)
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Total Estimado
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[
                    { 
                      equipo: 'RTX A6000 (1 GPU)', 
                      precioHora: 0.534, 
                      storage: 0,
                      color: '#10b981'
                    },
                    { 
                      equipo: 'A100 40GB (1 GPU)', 
                      precioHora: 0.826, 
                      storage: 0,
                      color: '#3b82f6'
                    }
                  ].map((row, index) => {
                    const ocho_horas = (row.precioHora * 8).toFixed(2);
                    const total = (parseFloat(ocho_horas) + row.storage).toFixed(2);
                    return (
                      <TableRow 
                        key={index}
                        sx={{ 
                          bgcolor: index % 2 === 0 
                            ? (darkMode === 1 ? '#1e1e1e' : 'white')
                            : (darkMode === 1 ? '#2a2a2a' : '#f9fafb'),
                          '&:hover': {
                            bgcolor: darkMode === 1 ? '#404040' : '#f3f4f6'
                          }
                        }}
                      >
                        <TableCell sx={{ 
                          color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                          fontWeight: 'bold',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          {row.equipo}
                        </TableCell>
                        <TableCell align="center" sx={{ 
                          color: darkMode === 1 ? '#b0b0b0' : 'inherit',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          ${row.precioHora}
                        </TableCell>
                        <TableCell align="center" sx={{ 
                          color: row.color,
                          fontWeight: 'bold',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          ${ocho_horas}
                        </TableCell>
                        <TableCell align="center" sx={{ 
                          color: darkMode === 1 ? '#b0b0b0' : 'inherit',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          Incluido
                        </TableCell>
                        <TableCell align="center" sx={{ 
                          color: row.color,
                          fontWeight: 'bold',
                          fontSize: '1.1rem',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          ${total}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Análisis Comparativo */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#064e3b' : '#f0fdf4', 
                borderLeft: darkMode === 1 ? '4px solid #10b981' : '4px solid #059669',
                p: 3,
                borderRadius: '0 8px 8px 0'
              }}>
                <Typography 
                  variant="subtitle1" 
                  fontWeight="bold" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  💰 Diferencia de Costo
                </Typography>
                <Typography
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit', mb: 2 }}
                >
                  Por jornada de 8 horas, la A100 40GB es **$2.34 más costosa** que la RTX A6000.
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: darkMode === 1 ? '#10b981' : '#059669', fontWeight: 'bold' }}
                >
                  RTX A6000 resulta 35.4% más económica
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#581c87' : '#f3e8ff', 
                borderLeft: darkMode === 1 ? '4px solid #a855f7' : '4px solid #7c3aed',
                p: 3,
                borderRadius: '0 8px 8px 0'
              }}>
                <Typography 
                  variant="subtitle1" 
                  fontWeight="bold" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  ⚡ Rendimiento vs Precio
                </Typography>
                <Typography
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  Aunque la **RTX A6000** es más económica, la **A100 40GB** procesa significativamente más rápido con vLLM, 
                  lo que puede compensar el costo adicional en proyectos con grandes volúmenes de procesamiento.
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Recomendación Final */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1f2937' : '#f3f4f6', 
            borderLeft: darkMode === 1 ? '4px solid #6b7280' : '4px solid #9ca3af',
            p: 3,
            borderRadius: '0 8px 8px 0'
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              📊 Recomendación Económica
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              La elección del equipo depende de las prioridades del proyecto:
              <br/>• **RTX A6000**: Recomendada para **presupuestos limitados** ($4.27 por 8 horas) con tiempos de procesamiento aceptables
              <br/>• **A100 40GB con vLLM**: Recomendada para **proyectos de gran volumen** donde la velocidad es crítica (4-7x más rápido que Transformers)
              <br/>• Ambos equipos incluyen **storage de 50GB** sin costos adicionales
              <br/>• La **diferencia de velocidad** de la A100 puede justificar el costo adicional en producción intensiva
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte13NOV25;

