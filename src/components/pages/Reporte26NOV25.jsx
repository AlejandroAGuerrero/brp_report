import React, { useContext } from 'react';
import { Box, Typography, Paper, Stack, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import StorageIcon from '@mui/icons-material/Storage';
import CodeIcon from '@mui/icons-material/Code';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte26NOV25 = () => {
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
        Reporte Técnico - 26 Noviembre 2025
      </Typography>

      {/* Sección 1: ¿Qué es Gemini File Search? */}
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
            <SearchIcon />
            <Typography variant="h6">¿Qué es Gemini File Search?</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Gemini File Search es una herramienta de **RAG (Retrieval-Augmented Generation)** completamente 
            integrada que ofrece Google como parte de su API de Gemini. Proporciona búsqueda semántica y 
            generación de respuestas contextualizadas en un solo servicio administrado.
          </Typography>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1e2a3a' : '#eff6ff', 
            borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #1e40af',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 2
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#93c5fd' : 'inherit' }}
            >
              📌 Características Principales
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
            >
              • **Servicio Completamente Administrado**: No requiere infraestructura adicional<br/>
              • **Integración Nativa**: Funciona directamente con la API de Gemini<br/>
              • **Procesamiento Automático**: Maneja chunking, embeddings y recuperación de forma transparente<br/>
              • **Citaciones Automáticas**: Las respuestas incluyen referencias a los documentos fuente
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Arquitectura y Componentes */}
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
            <StorageIcon />
            <Typography variant="h6">Arquitectura y Componentes</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 3 }}
          >
            La arquitectura de Gemini File Search está diseñada para ofrecer un sistema RAG completo 
            con múltiples componentes integrados que trabajan de manera transparente.
          </Typography>

          {/* File Search Store */}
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
              1. File Search Store
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Contenedor donde se almacenan y organizan los documentos. Similar a una "carpeta inteligente" 
              en la infraestructura de Google.
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#2d1f3a' : '#f3e8ff', 
              borderLeft: darkMode === 1 ? '4px solid #c084fc' : '4px solid #7c3aed',
              p: 2,
              borderRadius: '0 8px 8px 0',
              mt: 2
            }}>
              <Typography 
                variant="body2"
                sx={{ color: darkMode === 1 ? '#e9d5ff' : 'inherit' }}
              >
                💾 Permite organizar múltiples documentos en un único espacio de trabajo para búsquedas 
                eficientes y recuperación contextual.
              </Typography>
            </Box>
          </Box>

          {/* Chunking Automático */}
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
              2. Chunking Automático
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              División inteligente de documentos en fragmentos manejables para procesamiento eficiente.
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#2d1f3a' : '#f3e8ff', 
              borderLeft: darkMode === 1 ? '4px solid #c084fc' : '4px solid #7c3aed',
              p: 2,
              borderRadius: '0 8px 8px 0',
              mt: 2
            }}>
              <Typography 
                variant="body2"
                sx={{ color: darkMode === 1 ? '#e9d5ff' : 'inherit' }}
              >
                ✂️ El sistema divide automáticamente los documentos en chunks óptimos, considerando 
                límites de contexto y preservando la coherencia semántica.
              </Typography>
            </Box>
          </Box>

          {/* Embeddings Vectoriales */}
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
              3. Embeddings Vectoriales
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Conversión automática de texto a vectores para búsqueda semántica (similar a Cohere).
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#2d1f3a' : '#f3e8ff', 
              borderLeft: darkMode === 1 ? '4px solid #c084fc' : '4px solid #7c3aed',
              p: 2,
              borderRadius: '0 8px 8px 0',
              mt: 2
            }}>
              <Typography 
                variant="body2"
                sx={{ color: darkMode === 1 ? '#e9d5ff' : 'inherit' }}
              >
                🔢 Utiliza modelos de embeddings de Google para transformar el contenido en 
                representaciones vectoriales de alta calidad, optimizadas para búsqueda semántica.
              </Typography>
            </Box>
          </Box>

          {/* Recuperación Semántica */}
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
              4. Recuperación Semántica
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Búsqueda basada en significado, no solo palabras clave exactas.
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#2d1f3a' : '#f3e8ff', 
              borderLeft: darkMode === 1 ? '4px solid #c084fc' : '4px solid #7c3aed',
              p: 2,
              borderRadius: '0 8px 8px 0',
              mt: 2
            }}>
              <Typography 
                variant="body2"
                sx={{ color: darkMode === 1 ? '#e9d5ff' : 'inherit' }}
              >
                🔍 El sistema encuentra documentos relevantes basándose en el contexto y significado 
                de las consultas, no solo en coincidencias exactas de texto.
              </Typography>
            </Box>
          </Box>

          {/* Generación Integrada */}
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
              5. Generación Integrada
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Respuestas generadas automáticamente con citaciones de las fuentes utilizadas.
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#2d1f3a' : '#f3e8ff', 
              borderLeft: darkMode === 1 ? '4px solid #c084fc' : '4px solid #7c3aed',
              p: 2,
              borderRadius: '0 8px 8px 0',
              mt: 2
            }}>
              <Typography 
                variant="body2"
                sx={{ color: darkMode === 1 ? '#e9d5ff' : 'inherit' }}
              >
                📝 Gemini genera respuestas contextualizadas e incluye automáticamente referencias 
                a los documentos específicos utilizados, facilitando la verificación de información.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Sección 3: Capacidades Técnicas */}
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
            <CodeIcon />
            <Typography variant="h6">Capacidades Técnicas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          {/* Formatos de Archivo Soportados */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
                fontWeight: 'bold',
                mb: 3
              }}
            >
              Formatos de Archivo Soportados
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#1a3a2f' : '#f0fdf4',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #34d399' : '2px solid #059669',
                  height: '100%'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#6ee7b7' : '#059669', fontWeight: 'bold' }}
                  >
                    📄 Documentos
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                  >
                    • PDF<br/>
                    • Word (.docx)<br/>
                    • Excel (.xlsx)<br/>
                    • PowerPoint (.pptx)<br/>
                    • RTF
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#eff6ff',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #60a5fa' : '2px solid #1e40af',
                  height: '100%'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#93c5fd' : '#1e40af', fontWeight: 'bold' }}
                  >
                    💻 Código
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                  >
                    • Python<br/>
                    • JavaScript<br/>
                    • Java<br/>
                    • C++, Go, Rust<br/>
                    • Y más...
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#3a2d1a' : '#fef3c7',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #fbbf24' : '2px solid #d97706',
                  height: '100%'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#fcd34d' : '#d97706', fontWeight: 'bold' }}
                  >
                    📝 Texto
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                  >
                    • TXT<br/>
                    • Markdown<br/>
                    • HTML<br/>
                    • CSV, JSON, XML
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#2d1f3a' : '#f3e8ff',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #c084fc' : '2px solid #7c3aed',
                  height: '100%'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#d8b4fe' : '#7c3aed', fontWeight: 'bold' }}
                  >
                    🔧 Otros
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                  >
                    • LaTeX<br/>
                    • SQL<br/>
                    • Shell scripts<br/>
                    • Y más formatos técnicos
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Límites y Restricciones */}
          <Box sx={{ mb: 4, mt: 10 }}>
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
              Límites y Restricciones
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
                      Concepto
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Límite
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Nivel
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[
                    { concepto: 'Tamaño por archivo', limite: '100 MB', nivel: 'Todos' },
                    { concepto: 'Almacenamiento total', limite: '1 GB', nivel: 'Gratuito' },
                    { concepto: 'Almacenamiento total', limite: '10 GB', nivel: 'Nivel 1' },
                    { concepto: 'Almacenamiento total', limite: '100 GB', nivel: 'Nivel 2' },
                    { concepto: 'Almacenamiento total', limite: '1 TB', nivel: 'Nivel 3' },
                    { concepto: 'Tamaño recomendado por store', limite: '< 20 GB', nivel: 'Óptimo para latencia' }
                  ].map((row, index) => (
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
                        {row.concepto}
                      </TableCell>
                      <TableCell align="center" sx={{ 
                        color: darkMode === 1 ? '#60a5fa' : '#1e40af',
                        fontWeight: 'bold',
                        borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                      }}>
                        {row.limite}
                      </TableCell>
                      <TableCell align="center" sx={{ 
                        color: darkMode === 1 ? '#a855f7' : '#7c3aed',
                        fontWeight: 'bold',
                        borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                      }}>
                        {row.nivel}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Nota Importante */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#3a1a1a' : '#fef2f2', 
            borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 4
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#fca5a5' : '#dc2626' }}
            >
              ⚠️ Consideraciones Importantes
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: darkMode === 1 ? '#fecaca' : '#dc2626' }}
            >
              Para obtener la mejor latencia y rendimiento, se recomienda mantener los stores 
              por debajo de 20 GB. Stores más grandes pueden experimentar tiempos de respuesta 
              más lentos durante las búsquedas.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 4: Modelo de Precios */}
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
            <Typography variant="h6">Modelo de Precios</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 4 }}
          >
            Gemini File Search ofrece un modelo de precios transparente y competitivo, 
            con varios servicios sin costo adicional.
          </Typography>

          {/* Tabla de Precios */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#3a2d1a' : '#fef3c7',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #fbbf24' : '2px solid #d97706',
                textAlign: 'center',
                height: '100%'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#fcd34d' : 'inherit' }}
                >
                  💰 Indexación (Embeddings)
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#f59e0b', mb: 1 }}
                >
                  $0.15
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  por 1 millón de tokens
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#1a3a2f' : '#f0fdf4',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #34d399' : '2px solid #059669',
                textAlign: 'center',
                height: '100%'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#6ee7b7' : 'inherit' }}
                >
                  💾 Almacenamiento
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#10b981', mb: 1 }}
                >
                  $0.00
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  sin costo
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#1a3a2f' : '#f0fdf4',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #34d399' : '2px solid #059669',
                textAlign: 'center',
                height: '100%'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#6ee7b7' : 'inherit' }}
                >
                  🔍 Consultas (Embeddings)
                </Typography>
                <Typography 
                  variant="h3" 
                  sx={{ color: '#10b981', mb: 1 }}
                >
                  $0.00
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  sin costo
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#1e2a3a' : '#eff6ff',
                borderRadius: 2,
                border: darkMode === 1 ? '2px solid #60a5fa' : '2px solid #1e40af',
                textAlign: 'center',
                height: '100%'
              }}>
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#93c5fd' : 'inherit' }}
                >
                  📄 Tokens Recuperados
                </Typography>
                <Typography 
                  variant="h4" 
                  sx={{ color: '#3b82f6', mb: 1 }}
                >
                  Contexto
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}
                >
                  cobrados como tokens de contexto normales
                </Typography>
              </Box>
            </Grid>
          </Grid>

          {/* Análisis de Precios */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1a3a2f' : '#f0fdf4', 
            borderLeft: darkMode === 1 ? '4px solid #34d399' : '4px solid #059669',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mb: 3,
            mt: 10
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#6ee7b7' : 'inherit' }}
            >
              ✅ Ventajas del Modelo de Precios
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
            >
              • **Costo único de indexación**: Solo pagas una vez al procesar los documentos<br/>
              • **Almacenamiento gratuito**: No hay costos recurrentes por almacenar tus documentos<br/>
              • **Consultas sin costo**: Las búsquedas y embeddings de queries no tienen cargo adicional<br/>
              • **Transparencia total**: Solo pagas por los tokens de contexto que uses en las respuestas
            </Typography>
          </Box>

          {/* Ejemplo de Costo */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1e2a3a' : '#eff6ff', 
            borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #1e40af',
            p: 3,
            borderRadius: '0 8px 8px 0'
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#93c5fd' : 'inherit' }}
            >
              💡 Ejemplo Práctico
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
            >
              Si indexas **10 GB de documentos** (~2.5 millones de tokens):<br/>
              • **Costo de indexación**: $0.15 × 2.5 = **$0.375 (pago único)**<br/>
              • **Almacenamiento**: **$0.00 (gratuito)**<br/>
              • **Consultas ilimitadas**: **$0.00 (gratuitas)**<br/>
              • Solo pagas tokens de contexto de Gemini cuando obtienes respuestas
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 5: Comparación Cohere vs Gemini File Search */}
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
            ? 'linear-gradient(90deg, #d97706 0%, #f59e0b 100%)'
            : 'linear-gradient(90deg, #d97706 0%, #f59e0b 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SearchIcon />
            <Typography variant="h6">Comparación: Cohere vs Gemini File Search</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          {/* Tabla Comparativa General */}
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
              Tabla Comparativa General
            </Typography>

            <TableContainer sx={{ 
              bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
            }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ 
                    bgcolor: darkMode === 1 ? '#d97706' : '#f59e0b'
                  }}>
                    <TableCell sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none',
                      width: '30%'
                    }}>
                      Aspecto
                    </TableCell>
                    <TableCell sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none',
                      width: '35%'
                    }}>
                      Sistema Actual (Cohere)
                    </TableCell>
                    <TableCell sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none',
                      width: '35%'
                    }}>
                      Gemini File Search
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[
                    { 
                      aspecto: 'Tipo de Solución', 
                      cohere: 'Infraestructura personalizada', 
                      gemini: 'RAG as a Service',
                      color: null
                    },
                    { 
                      aspecto: 'Embeddings', 
                      cohere: 'Cohere (gestionado manualmente)', 
                      gemini: 'Automático (modelo interno de Google)',
                      color: null
                    },
                    { 
                      aspecto: 'Base de Datos Vectorial', 
                      cohere: 'Propia (ej: Pinecone, Weaviate, Qdrant)', 
                      gemini: 'Integrada (administrada por Google)',
                      color: null
                    },
                    { 
                      aspecto: 'Chunking', 
                      cohere: 'Implementación personalizada', 
                      gemini: 'Automático',
                      color: null
                    },
                    { 
                      aspecto: 'Generación de Respuestas', 
                      cohere: 'LLM separado (requiere integración)', 
                      gemini: 'Integrado (Gemini)',
                      color: null
                    },
                    { 
                      aspecto: 'Escalabilidad', 
                      cohere: { text: 'Ilimitada', badge: 'success', desc: '(según infraestructura)' }, 
                      gemini: { text: 'Limitada', badge: 'danger', desc: '(máx. 1 TB)' },
                      color: 'badge'
                    },
                    { 
                      aspecto: 'Control', 
                      cohere: { text: 'Alto', badge: 'success', desc: '(control total)' }, 
                      gemini: { text: 'Bajo', badge: 'warning', desc: '(caja negra)' },
                      color: 'badge'
                    },
                    { 
                      aspecto: 'Complejidad Implementación', 
                      cohere: { text: 'Alta', badge: 'warning' }, 
                      gemini: { text: 'Baja', badge: 'success' },
                      color: 'badge'
                    },
                    { 
                      aspecto: 'Mantenimiento', 
                      cohere: { text: 'Alto', badge: 'warning' }, 
                      gemini: { text: 'Bajo', badge: 'success' },
                      color: 'badge'
                    },
                    { 
                      aspecto: 'Citaciones', 
                      cohere: 'Requiere implementación', 
                      gemini: 'Automáticas',
                      color: null
                    },
                    { 
                      aspecto: 'Flexibilidad', 
                      cohere: { text: 'Alta', badge: 'success' }, 
                      gemini: { text: 'Media', badge: 'warning' },
                      color: 'badge'
                    },
                    { 
                      aspecto: 'Costo Inicial', 
                      cohere: 'Alto (desarrollo + infraestructura)', 
                      gemini: 'Bajo (pago por uso)',
                      color: null
                    }
                  ].map((row, index) => {
                    const getBadgeStyles = (badge) => {
                      if (badge === 'success') {
                        return {
                          bgcolor: darkMode === 1 ? '#10b981' : '#059669',
                          color: 'white',
                          border: 'none'
                        };
                      }
                      if (badge === 'warning') {
                        return {
                          bgcolor: darkMode === 1 ? '#f59e0b' : '#d97706',
                          color: 'white',
                          border: 'none'
                        };
                      }
                      if (badge === 'danger') {
                        return {
                          bgcolor: darkMode === 1 ? '#ef4444' : '#dc2626',
                          color: 'white',
                          border: 'none'
                        };
                      }
                      return {
                        bgcolor: darkMode === 1 ? '#3b82f6' : '#1e40af',
                        color: 'white',
                        border: 'none'
                      };
                    };

                    const renderCell = (data) => {
                      if (typeof data === 'object' && data.badge) {
                        const badgeStyles = getBadgeStyles(data.badge);
                        return (
                          <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
                            <Box component="span" sx={{
                              display: 'inline-block',
                              bgcolor: badgeStyles.bgcolor,
                              color: badgeStyles.color,
                              px: 2,
                              py: 0.5,
                              borderRadius: 1,
                              fontWeight: 'bold',
                              fontSize: '0.875rem',
                              whiteSpace: 'nowrap'
                            }}>
                              {data.text}
                            </Box>
                            {data.desc && (
                              <Typography component="span" sx={{ 
                                ml: 1, 
                                fontSize: '0.875rem',
                                color: darkMode === 1 ? '#cbd5e1' : 'inherit'
                              }}>
                                {data.desc}
                              </Typography>
                            )}
                          </Box>
                        );
                      }
                      return data;
                    };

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
                          color: darkMode === 1 ? '#fbbf24' : '#d97706',
                          fontWeight: 'bold',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          {row.aspecto}
                        </TableCell>
                        <TableCell sx={{ 
                          color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          {renderCell(row.cohere)}
                        </TableCell>
                        <TableCell sx={{ 
                          color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                          borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                        }}>
                          {renderCell(row.gemini)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Análisis de Ventajas y Desventajas */}
          <Typography 
            variant="h5" 
            gutterBottom
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
              fontWeight: 'bold',
              mb: 3,
              mt: 5,
              textAlign: 'center'
            }}
          >
            Análisis de Ventajas y Desventajas
          </Typography>

          {/* Sistema Actual (Cohere) */}
          <Box sx={{ mb: 4, mt: 3 }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#60a5fa' : '#1e40af',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              Sistema Actual (Cohere + BD Vectorial Propia)
            </Typography>

            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#1a3a2f' : '#f0fdf4', 
                  borderLeft: darkMode === 1 ? '4px solid #34d399' : '4px solid #059669',
                  p: 3,
                  borderRadius: '0 8px 8px 0',
                  height: '100%'
                }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight="bold" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#6ee7b7' : '#059669' }}
                  >
                    ✅ Ventajas
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
                  >
                    • **Escalabilidad ilimitada**: Puede manejar 500,000+ libros sin restricciones<br/>
                    • **Control total**: Decides cómo hacer chunking, qué modelo usar, cómo optimizar<br/>
                    • **Flexibilidad**: Puedes cambiar componentes independientemente<br/>
                    • **Personalización**: Optimizado específicamente para tu caso de uso (bibliotecas)<br/>
                    • **Independencia**: No dependes de un solo proveedor<br/>
                    • **Procesamiento OCR integrado**: Ya tienes el pipeline establecido
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#3a1a1a' : '#fef2f2', 
                  borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626',
                  p: 3,
                  borderRadius: '0 8px 8px 0',
                  height: '100%'
                }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight="bold" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#fca5a5' : '#dc2626' }}
                  >
                    ❌ Desventajas
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: darkMode === 1 ? '#fecaca' : '#dc2626' }}
                  >
                    • **Complejidad**: Requiere mantener múltiples componentes<br/>
                    • **Costo de desarrollo**: Tiempo invertido en implementación<br/>
                    • **Mantenimiento**: Actualizaciones, monitoreo, debugging<br/>
                    • **Infraestructura**: Necesitas gestionar servidores/servicios<br/>
                    • **Expertise**: Requiere conocimiento técnico especializado
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Gemini File Search */}
          <Box sx={{ mb: 4, mt: 10 }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#a855f7' : '#7c3aed',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              Gemini File Search
            </Typography>

            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#1a3a2f' : '#f0fdf4', 
                  borderLeft: darkMode === 1 ? '4px solid #34d399' : '4px solid #059669',
                  p: 3,
                  borderRadius: '0 8px 8px 0',
                  height: '100%'
                }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight="bold" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#6ee7b7' : '#059669' }}
                  >
                    ✅ Ventajas
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
                  >
                    • **Simplicidad extrema**: Una sola API para todo<br/>
                    • **Sin infraestructura**: Google gestiona todo<br/>
                    • **Desarrollo rápido**: Prototipo funcional en minutos<br/>
                    • **Citaciones automáticas**: Trazabilidad de información<br/>
                    • **Integración nativa**: Funciona perfecto con Gemini<br/>
                    • **Múltiples formatos**: Acepta PDFs, Word, código directamente<br/>
                    • **Costo predecible**: Pago por uso sin sorpresas
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#3a1a1a' : '#fef2f2', 
                  borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626',
                  p: 3,
                  borderRadius: '0 8px 8px 0',
                  height: '100%'
                }}>
                  <Typography 
                    variant="subtitle1" 
                    fontWeight="bold" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#fca5a5' : '#dc2626' }}
                  >
                    ❌ Desventajas
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: darkMode === 1 ? '#fecaca' : '#dc2626' }}
                  >
                    • **Límite crítico**: Máximo 1 TB (insuficiente para 500K libros)<br/>
                    • **Caja negra**: No controlas chunking ni embeddings<br/>
                    • **Dependencia**: Atado al ecosistema Google<br/>
                    • **Menos flexible**: No puedes optimizar para casos específicos<br/>
                    • **Latencia**: Stores &gt;20GB tienen peor rendimiento<br/>
                    • **Lock-in**: Migrar sería complejo
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Casos de Uso Recomendados */}
          <Box sx={{ mb: 3, mt: 10 }}>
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
              Casos de Uso Recomendados
            </Typography>

            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#eff6ff',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #60a5fa' : '2px solid #1e40af',
                  height: '100%'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#93c5fd' : '#1e40af', fontWeight: 'bold' }}
                  >
                    🔧 Usar Sistema Actual (Cohere)
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
                  >
                    • Biblioteca completa (500K libros)<br/>
                    • Búsquedas en producción<br/>
                    • Volumen masivo de datos<br/>
                    • Necesitas control total<br/>
                    • Optimizaciones específicas
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#2d1f3a' : '#f3e8ff',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #c084fc' : '2px solid #7c3aed',
                  height: '100%'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#d8b4fe' : '#7c3aed', fontWeight: 'bold' }}
                  >
                    ⚡ Usar Gemini File Search
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
                  >
                    • Colecciones pequeñas (&lt;10GB)<br/>
                    • Prototipos y POCs<br/>
                    • Documentación técnica<br/>
                    • Proyectos secundarios<br/>
                    • Casos de uso administrativos
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Conclusión Final */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1f2937' : '#f3f4f6', 
            borderLeft: darkMode === 1 ? '4px solid #6b7280' : '4px solid #9ca3af',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 10
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              🎯 Conclusión
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
            >
              La elección entre **Cohere** y **Gemini File Search** depende completamente de la escala 
              y requisitos del proyecto. Para un sistema de biblioteca de **500,000 libros**, el 
              **sistema actual con Cohere** es la única opción viable debido a las limitaciones de 
              almacenamiento de Gemini. Sin embargo, para proyectos más pequeños o prototipos, 
              **Gemini File Search** ofrece una solución extremadamente rápida y económica de implementar.
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte26NOV25;
