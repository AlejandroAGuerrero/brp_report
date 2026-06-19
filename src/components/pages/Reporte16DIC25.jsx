import React, { useContext } from 'react';
import { Box, Typography, Paper, Stack, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import StorageIcon from '@mui/icons-material/Storage';
import CodeIcon from '@mui/icons-material/Code';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import WarningIcon from '@mui/icons-material/Warning';
import ScienceIcon from '@mui/icons-material/Science';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte16DIC25 = () => {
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
        Reporte Técnico - 16 Diciembre 2025
      </Typography>

      {/* Sección 1: Introducción - Pruebas Realizadas */}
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
            <ScienceIcon />
            <Typography variant="h6">Pruebas Realizadas - Google File Search</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Se realizaron pruebas prácticas con <strong>Google File Search</strong>, una herramienta de 
            RAG (Retrieval-Augmented Generation) completamente integrada que ofrece Google como parte 
            de su API de Gemini. El objetivo fue evaluar su funcionamiento, capacidades y limitaciones.
          </Typography>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1a2f3a' : '#ecfeff', 
            borderLeft: darkMode === 1 ? '4px solid #22d3ee' : '4px solid #0891b2',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 2
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#67e8f9' : 'inherit' }}
            >
              🧪 Resumen de Pruebas
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
            >
              • Se desarrollaron <strong>2 scripts</strong> para interactuar con Google File Search<br/>
              • Se subieron <strong>12 archivos PDF</strong> al almacén de búsqueda<br/>
              • Se realizaron múltiples consultas para evaluar las respuestas<br/>
              • Se identificaron limitaciones importantes del servicio
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Primer Código - Crear File Search Store */}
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
            <Typography variant="h6">Código 1: Crear File Search Store</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 3 }}
          >
            El primer código desarrollado se encarga de crear un <strong>File Search Store</strong> 
            (Almacén de búsqueda de archivos) y subir documentos PDF para su procesamiento.
          </Typography>

          {/* Funcionalidades del Código 1 */}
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
              Funcionalidades
            </Typography>

            <Grid container spacing={3}>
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
                    🏗️ Crear Store
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                  >
                    Crea un nuevo File Search Store en la infraestructura de Google. Al crearlo, 
                    el código <strong>comparte el ID del almacén</strong> para uso posterior.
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
                    📤 Subir Archivos
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                  >
                    Sube archivos PDF al almacén para su indexación. En esta prueba se 
                    subieron <strong>12 archivos PDF</strong> en total.
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          {/* Requisitos */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#3a2d1a' : '#fef3c7', 
            borderLeft: darkMode === 1 ? '4px solid #fbbf24' : '4px solid #d97706',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#fcd34d' : '#d97706' }}
            >
              🔑 Requisitos
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: darkMode === 1 ? '#fde68a' : 'inherit' }}
            >
              Para crear un store, subir archivos y consultar información es necesario contar con una 
              <strong> API KEY</strong> de Google válida con acceso a la API de Gemini.
            </Typography>
          </Box>

          {/* Datos de la prueba */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1a3a2f' : '#f0fdf4', 
            borderLeft: darkMode === 1 ? '4px solid #34d399' : '4px solid #059669',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#6ee7b7' : '#059669' }}
            >
              📊 Datos de la Prueba
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: darkMode === 1 ? '#a7f3d0' : 'inherit' }}
            >
              • <strong>Archivos subidos:</strong> 12 PDFs<br/>
              • <strong>Store ID generado:</strong> fileSearchStores/pruebafilesearchstore-w9p0pjubkv7f
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 3: Segundo Código - Script de Consultas */}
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
            <CodeIcon />
            <Typography variant="h6">Código 2: Script para Consultas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 3 }}
          >
            El segundo código es un <strong>script para hacer consultas</strong> a los documentos 
            almacenados en Google File Search Store. Permite hacer preguntas en lenguaje natural 
            sobre los PDFs subidos previamente.
          </Typography>

          {/* Funcionamiento */}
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
              Funcionamiento
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#1e2a3a' : '#eff6ff', 
              borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #1e40af',
              p: 3,
              borderRadius: '0 8px 8px 0'
            }}>
              <Typography
                sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
              >
                1. El usuario escribe una <strong>pregunta</strong> en lenguaje natural<br/>
                2. El código consulta la información al <strong>Store</strong> (debe estar configurado el ID)<br/>
                3. Utiliza el modelo <strong>gemini-2.5-flash</strong> para procesar y generar respuestas<br/>
                4. Se recibe la respuesta basada en el contenido de los documentos
              </Typography>
            </Box>
          </Box>

          {/* Configuración */}
          <TableContainer sx={{ 
            bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
            borderRadius: 2,
            border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0'
          }}>
            <Table>
              <TableHead>
                <TableRow sx={{ 
                  bgcolor: darkMode === 1 ? '#1e40af' : '#3b82f6'
                }}>
                  <TableCell sx={{ 
                    color: 'white', 
                    fontWeight: 'bold',
                    borderBottom: 'none'
                  }}>
                    Parámetro
                  </TableCell>
                  <TableCell sx={{ 
                    color: 'white', 
                    fontWeight: 'bold',
                    borderBottom: 'none'
                  }}>
                    Valor
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { parametro: 'Modelo', valor: 'gemini-2.5-flash' },
                  { parametro: 'Store ID', valor: 'fileSearchStores/pruebafilesearchstore-w9p0pjubkv7f' },
                  { parametro: 'Tipo de consulta', valor: 'Lenguaje natural' }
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
                      color: darkMode === 1 ? '#93c5fd' : '#1e40af',
                      fontWeight: 'bold',
                      borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                    }}>
                      {row.parametro}
                    </TableCell>
                    <TableCell sx={{ 
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                      borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb',
                      fontFamily: 'monospace',
                      fontSize: '0.85rem'
                    }}>
                      {row.valor}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Paper>

      {/* Sección 4: Resultados de las Consultas */}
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
            <QuestionAnswerIcon />
            <Typography variant="h6">Resultados de las Consultas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 4 }}
          >
            A continuación se muestran ejemplos de consultas realizadas y las respuestas 
            obtenidas del sistema.
          </Typography>

          {/* Ejemplo 1: Trabajo de Campesinos */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#6ee7b7' : '#059669',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              ✅ Consulta Exitosa
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#1a1a2e' : '#f8fafc',
              p: 3,
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
              mb: 2
            }}>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  color: darkMode === 1 ? '#fbbf24' : '#d97706',
                  fontWeight: 'bold',
                  mb: 1
                }}
              >
                📝 Pregunta:
              </Typography>
              <Typography 
                sx={{ 
                  color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                  fontStyle: 'italic',
                  mb: 2
                }}
              >
                "Hablame del trabajo de campesinos, por favor"
              </Typography>

              <Typography 
                variant="subtitle2" 
                sx={{ 
                  color: darkMode === 1 ? '#34d399' : '#059669',
                  fontWeight: 'bold',
                  mb: 1
                }}
              >
                💬 Respuesta:
              </Typography>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#0d1117' : '#f1f5f9',
                p: 2,
                borderRadius: 1,
                fontFamily: 'monospace',
                fontSize: '0.85rem',
                color: darkMode === 1 ? '#c9d1d9' : '#334155',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.6
              }}>
                El trabajo de los campesinos, según la información disponible, está a menudo asociado con una vida de grandes desafíos y dificultades. Se describe a los "hombres del campo" como desnutridos y sin esperanzas, con familias sumidas en la miseria. Esto sugiere que las condiciones laborales y de vida para muchos campesinos pueden ser duras y llevar a la pobreza extrema.

La vida real de estos trabajadores se expone a través de relatos que hablan de tragedias ocultas, incluso la muerte, lo que subraya la dureza de su existencia diaria.

En un contexto histórico, se menciona que figuras como Morelos trabajaron desde jóvenes para mantener a sus familias, lo que incluía tener contacto con "trabajadores de los campos". Esto indica que el trabajo agrícola ha sido históricamente una forma fundamental de subsistencia familiar, a menudo marcada por el esfuerzo y la necesidad.

Además, el trabajo de los campesinos se vincula a problemáticas sociales y políticas más amplias, como debates sobre la justicia, la distribución de la tierra y la promoción de la pequeña propiedad, lo que sugiere que sus condiciones laborales han sido y son parte integral de discusiones sobre la equidad social.
              </Box>
            </Box>
          </Box>

          {/* Ejemplo 2: UNESCO */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#6ee7b7' : '#059669',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              ✅ Consulta sobre UNESCO
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#1a1a2e' : '#f8fafc',
              p: 3,
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
              mb: 2
            }}>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  color: darkMode === 1 ? '#fbbf24' : '#d97706',
                  fontWeight: 'bold',
                  mb: 1
                }}
              >
                📝 Pregunta:
              </Typography>
              <Typography 
                sx={{ 
                  color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                  fontStyle: 'italic',
                  mb: 2
                }}
              >
                "Hablame de la UNESCO"
              </Typography>

              <Typography 
                variant="subtitle2" 
                sx={{ 
                  color: darkMode === 1 ? '#34d399' : '#059669',
                  fontWeight: 'bold',
                  mb: 1
                }}
              >
                💬 Respuesta:
              </Typography>
              <Box sx={{ 
                bgcolor: darkMode === 1 ? '#0d1117' : '#f1f5f9',
                p: 2,
                borderRadius: 1,
                fontFamily: 'monospace',
                fontSize: '0.85rem',
                color: darkMode === 1 ? '#c9d1d9' : '#334155',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.6
              }}>
                La UNESCO, que significa Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura, es un organismo especializado con sede en París.

Sus principales funciones son:
• Colaborar en el desarrollo de actividades educativas.
• Promover el conocimiento y la comprensión mutua entre los pueblos.
• Impulsar la educación popular y la difusión de la cultura.
• Contribuir a la conservación, el progreso y la difusión del saber.

La UNESCO lleva a cabo diversos proyectos importantes en México en cooperación con el gobierno. Algunos de estos programas incluyen:
• El Centro Regional de Educación Fundamental para la América Latina (CREFAL), ubicado en Pátzcuaro, Michoacán.
• El Centro de Documentación Científica y Técnica, creado con la ayuda de la UNESCO en la Ciudad de México.
• El Proyecto Principal para el desarrollo de la Enseñanza Primaria obligatoria y gratuita en América Latina.
• Colaboración en proyectos relacionados con el desarrollo comunitario.
• El Instituto Latinoamericano de la Comunicación Educativa (ILCE).

México ha demostrado un gran interés y apoyo a los programas y proyectos de la UNESCO.
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Sección 5: Puntos a Considerar / Limitaciones */}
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
            <Typography variant="h6">Puntos a Considerar / Limitaciones</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 4 }}
          >
            Durante las pruebas se identificaron las siguientes limitaciones y consideraciones 
            importantes del servicio Google File Search.
          </Typography>

          {/* Limitación 1: Tamaño de archivo */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#fca5a5' : '#dc2626',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              1. Límite de Tamaño de Archivo
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#3a1a1a' : '#fef2f2', 
              borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626',
              p: 3,
              borderRadius: '0 8px 8px 0'
            }}>
              <Typography
                sx={{ color: darkMode === 1 ? '#fecaca' : '#dc2626' }}
              >
                Se realizó una prueba de procesamiento de un archivo de más de <strong>109,000 KB 
                (~106.4 MB)</strong>. El archivo <strong>no pudo ser procesado</strong> debido a las 
                limitaciones del servicio, que establece un máximo de 100 MB por archivo.
              </Typography>
            </Box>
          </Box>

          {/* Limitación 2: Sin ubicación de página */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#fca5a5' : '#dc2626',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              2. Sin Referencia de Página
            </Typography>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#3a1a1a' : '#fef2f2', 
              borderLeft: darkMode === 1 ? '4px solid #f87171' : '4px solid #dc2626',
              p: 3,
              borderRadius: '0 8px 8px 0'
            }}>
              <Typography
                sx={{ color: darkMode === 1 ? '#fecaca' : '#dc2626' }}
              >
                <strong>No es posible obtener la "ubicación"</strong> de la información dentro del documento. 
                Es decir, no hay manera de obtener el <strong>número de página</strong> donde se encuentra 
                el texto citado en la respuesta. Esto dificulta la verificación manual de las fuentes.
              </Typography>
            </Box>
          </Box>

          {/* Limitación 3: Caso especial - Preguntas similares */}
          <Box sx={{ mb: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{ 
                color: darkMode === 1 ? '#fca5a5' : '#dc2626',
                fontWeight: 'bold',
                mb: 2
              }}
            >
              3. Caso Especial: Preguntas Similares, Diferentes Respuestas
            </Typography>

            <Typography 
              paragraph 
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit', mb: 3 }}
            >
              Se detectó un comportamiento inconsistente donde <strong>2 preguntas muy similares</strong> 
              produjeron respuestas completamente diferentes:
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Box sx={{ 
                  bgcolor: darkMode === 1 ? '#3a1a1a' : '#fef2f2',
                  p: 3,
                  borderRadius: 2,
                  border: darkMode === 1 ? '2px solid #f87171' : '2px solid #dc2626',
                  height: '100%'
                }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom
                    sx={{ color: darkMode === 1 ? '#fca5a5' : '#dc2626', fontWeight: 'bold' }}
                  >
                    ❌ Pregunta sin respuesta
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#b0b0b0' : 'inherit',
                      fontStyle: 'italic',
                      mb: 2
                    }}
                  >
                    "Hablame de La Labor que realiza la UNESCO"
                  </Typography>
                  <Box sx={{ 
                    bgcolor: darkMode === 1 ? '#0d1117' : '#f1f5f9',
                    p: 2,
                    borderRadius: 1,
                    fontFamily: 'monospace',
                    fontSize: '0.9rem',
                    color: darkMode === 1 ? '#f87171' : '#dc2626',
                    textAlign: 'center'
                  }}>
                    <strong>Respuesta: None</strong>
                  </Box>
                </Box>
              </Grid>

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
                    ✅ Pregunta con respuesta
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#b0b0b0' : 'inherit',
                      fontStyle: 'italic',
                      mb: 2
                    }}
                  >
                    "Hablame de la UNESCO"
                  </Typography>
                  <Box sx={{ 
                    bgcolor: darkMode === 1 ? '#0d1117' : '#f1f5f9',
                    p: 2,
                    borderRadius: 1,
                    fontFamily: 'monospace',
                    fontSize: '0.9rem',
                    color: darkMode === 1 ? '#34d399' : '#059669',
                    textAlign: 'center'
                  }}>
                    <strong>Respuesta: Completa ✓</strong>
                  </Box>
                </Box>
              </Grid>
            </Grid>

            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#3a2d1a' : '#fef3c7', 
              borderLeft: darkMode === 1 ? '4px solid #fbbf24' : '4px solid #d97706',
              p: 3,
              borderRadius: '0 8px 8px 0',
              mt: 3
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#fcd34d' : '#d97706' }}
              >
                ⚠️ Análisis del comportamiento
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: darkMode === 1 ? '#fde68a' : 'inherit' }}
              >
                La diferencia entre ambas preguntas es mínima ("La Labor que realiza la" vs "la"), 
                sin embargo, el sistema devolvió <strong>None</strong> para la primera y una 
                respuesta completa para la segunda. Esto indica que la <strong>formulación específica 
                de la pregunta</strong> puede afectar significativamente los resultados.
              </Typography>
            </Box>
          </Box>

          {/* Resumen de Limitaciones */}
          <Box sx={{ mt: 5 }}>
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
              Resumen de Limitaciones Encontradas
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
                      Limitación
                    </TableCell>
                    <TableCell sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Descripción
                    </TableCell>
                    <TableCell align="center" sx={{ 
                      color: 'white', 
                      fontWeight: 'bold',
                      borderBottom: 'none'
                    }}>
                      Impacto
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[
                    { 
                      limitacion: 'Tamaño máximo de archivo', 
                      descripcion: 'Archivos mayores a 100 MB no pueden ser procesados', 
                      impacto: 'Alto'
                    },
                    { 
                      limitacion: 'Sin referencia de página', 
                      descripcion: 'No se puede obtener el número de página de la información', 
                      impacto: 'Medio'
                    },
                    { 
                      limitacion: 'Sensibilidad a formulación', 
                      descripcion: 'Preguntas similares pueden dar resultados muy diferentes', 
                      impacto: 'Medio'
                    }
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
                        color: darkMode === 1 ? '#fca5a5' : '#dc2626',
                        fontWeight: 'bold',
                        borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                      }}>
                        {row.limitacion}
                      </TableCell>
                      <TableCell sx={{ 
                        color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                        borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                      }}>
                        {row.descripcion}
                      </TableCell>
                      <TableCell align="center" sx={{ 
                        borderBottom: darkMode === 1 ? '1px solid #404040' : '1px solid #e5e7eb'
                      }}>
                        <Box component="span" sx={{
                          display: 'inline-block',
                          bgcolor: row.impacto === 'Alto' 
                            ? (darkMode === 1 ? '#dc2626' : '#ef4444')
                            : (darkMode === 1 ? '#f59e0b' : '#fbbf24'),
                          color: 'white',
                          px: 2,
                          py: 0.5,
                          borderRadius: 1,
                          fontWeight: 'bold',
                          fontSize: '0.875rem'
                        }}>
                          {row.impacto}
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Paper>

      {/* Sección 6: Conclusiones */}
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
            ? 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)'
            : 'linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SearchIcon />
            <Typography variant="h6">Conclusiones</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#1f2937' : '#f3f4f6', 
            borderLeft: darkMode === 1 ? '4px solid #818cf8' : '4px solid #4f46e5',
            p: 3,
            borderRadius: '0 8px 8px 0'
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#a5b4fc' : '#4f46e5' }}
            >
              🎯 Resumen de la Evaluación
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#cbd5e1' : 'inherit' }}
            >
              Google File Search demostró ser una herramienta <strong>funcional y fácil de implementar</strong> 
              para realizar búsquedas semánticas en documentos PDF. Sin embargo, presenta 
              <strong> limitaciones importantes</strong> que deben considerarse:<br/><br/>
              
              • El <strong>límite de 100 MB por archivo</strong> puede ser restrictivo para documentos grandes<br/>
              • La <strong>falta de referencias de página</strong> dificulta la verificación de fuentes<br/>
              • La <strong>sensibilidad a la formulación de preguntas</strong> requiere cuidado al consultar<br/><br/>
              
              Para proyectos con documentos pequeños o medianos y donde la referencia exacta de página 
              no sea crítica, <strong>Google File Search puede ser una solución viable</strong>. Para 
              casos de uso más exigentes, se recomienda evaluar alternativas o complementar con 
              procesamiento adicional.
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte16DIC25;
