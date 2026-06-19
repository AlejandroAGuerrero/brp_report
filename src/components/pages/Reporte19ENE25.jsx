import React, { useContext, useEffect } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Grid, 
  Stack, 
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import ApiIcon from '@mui/icons-material/Api';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import StorageIcon from '@mui/icons-material/Storage';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte19ENE25 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Datos de las APIs
  const apis = [
    {
      nombre: 'API1',
      descripcion: 'Recibe libros PDF, los separa en páginas, envía a API2, guarda resultados en MySQL',
      puerto: 3001,
      color: '#4070F4'
    },
    {
      nombre: 'API2',
      descripcion: 'Convierte PDF→PNG, clasifica con API3, coordina OCR y descripciones, retorna resultados',
      puerto: 3001,
      color: '#22c55e',
      esOrquestador: true
    },
    {
      nombre: 'API3',
      descripcion: 'Clasifica páginas: "solo texto", "solo imagen", "con ambos", "sin nada"',
      puerto: 3003,
      color: '#8b5cf6'
    },
    {
      nombre: 'API4',
      descripcion: 'Extrae texto de imágenes con DeepSeek OCR (principal)',
      puerto: 3004,
      color: '#f59e0b'
    },
    {
      nombre: 'API5',
      descripcion: 'Genera descripciones de imágenes con Gemini',
      puerto: 3005,
      color: '#ef4444'
    },
    {
      nombre: 'API6',
      descripcion: 'Valida descripciones y filtra marcas de agua',
      puerto: 3006,
      color: '#06b6d4'
    },
    {
      nombre: 'API8',
      descripcion: 'OCR alternativo con Gemini (fallback de API4)',
      puerto: 3008,
      color: '#ec4899'
    },
    {
      nombre: 'API9',
      descripcion: 'Corrige texto OCR (ortografía, gramática, guiones)',
      puerto: 3009,
      color: '#84cc16'
    }
  ];

  // Pasos del flujo
  const pasosFlujo = [
    {
      numero: 1,
      titulo: 'Cliente → API1',
      descripcion: 'Cliente envía libro PDF con metadatos'
    },
    {
      numero: 2,
      titulo: 'API1',
      descripcion: 'Separa PDF en páginas y responde inmediatamente'
    },
    {
      numero: 3,
      titulo: 'API1 → API2',
      descripcion: 'Envía cada página PDF (en paralelo)'
    },
    {
      numero: 4,
      titulo: 'API2 (Orquestador)',
      descripcion: [
        'Convierte PDF → PNG (600 DPI)',
        'Clasifica con API3',
        'Si tiene texto → API4 (OCR) o API8 (fallback)',
        'Si tiene imágenes → API5 (descripciones) → API6 (valida)',
        'Si texto necesita corrección → API9',
        'Retorna resultado a API1'
      ]
    },
    {
      numero: 5,
      titulo: 'API1',
      descripcion: 'Guarda OCR, clasificación y descripciones en MySQL'
    }
  ];

  useEffect(() => {
    const mainElement = document.querySelector('main');
    if (mainElement) {
      requestAnimationFrame(() => {
        mainElement.scrollTop = 0;
      });
    }
  }, []);

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
      bgcolor: darkMode === 1 ? '#0a0a0a' : 'inherit',
      minHeight: '100vh',
      gap: 3
    }}>
      <ScrollToTop />
      
      {/* Encabezado */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          borderRadius: 2, 
          background: darkMode === 1 
            ? 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' 
            : 'linear-gradient(135deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2} mb={2}>
          <ArchitectureIcon sx={{ fontSize: 40 }} />
          <Box>
            <Typography variant="h3" gutterBottom>
              Arquitectura del Sistema BARPE
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Sistema de Procesamiento de Libros PDF - 19 Enero 2025
            </Typography>
          </Box>
        </Stack>
        <Typography variant="subtitle1" sx={{ mt: 2, opacity: 0.85 }}>
          El sistema procesa libros PDF en varias etapas usando 8 microservicios distribuidos en diferentes servidores
        </Typography>
      </Paper>

      {/* Tabla de APIs */}
      <Paper 
        elevation={2} 
        sx={{ 
          p: 3, 
          borderRadius: 2, 
          bgcolor: darkMode === 1 ? '#151515' : 'background.paper',
          border: darkMode === 1 ? '1px solid #2a2a2a' : 'none'
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2} mb={3}>
          <ApiIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Typography variant="h5" sx={{ color: darkMode === 1 ? '#e8e8e8' : '#2c3e50' }}>
            Tareas de cada API
          </Typography>
        </Stack>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: darkMode === 1 ? '#1f1f1f' : '#f5f5f5' }}>
                <TableCell sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e8e8e8' : '#2c3e50' }}>
                  API
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e8e8e8' : '#2c3e50' }}>
                  ¿Qué hace?
                </TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: darkMode === 1 ? '#e8e8e8' : '#2c3e50' }}>
                  Puerto
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {apis.map((api) => (
                <TableRow 
                  key={api.nombre}
                  sx={{ 
                    '&:hover': { 
                      bgcolor: darkMode === 1 ? '#1f1f1f' : '#f9f9f9' 
                    },
                    borderLeft: `4px solid ${api.color}`
                  }}
                >
                  <TableCell>
                    <Chip 
                      label={api.nombre}
                      sx={{ 
                        bgcolor: api.color,
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '0.9rem'
                      }}
                    />
                    {api.esOrquestador && (
                      <Chip 
                        label="ORQUESTADOR"
                        size="small"
                        sx={{ 
                          ml: 1,
                          bgcolor: darkMode === 1 ? '#2a2a2a' : '#e0e0e0',
                          color: darkMode === 1 ? '#e8e8e8' : '#333',
                          fontSize: '0.7rem'
                        }}
                      />
                    )}
                  </TableCell>
                  <TableCell sx={{ color: darkMode === 1 ? '#d0d0d0' : '#555' }}>
                    {api.descripcion}
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={api.puerto}
                      size="small"
                      sx={{ 
                        bgcolor: darkMode === 1 ? '#2a2a2a' : '#e8e8e8',
                        color: darkMode === 1 ? '#e8e8e8' : '#333',
                        fontWeight: 'bold'
                      }}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Flujo Completo */}
      <Paper 
        elevation={2} 
        sx={{ 
          p: 3, 
          borderRadius: 2, 
          bgcolor: darkMode === 1 ? '#151515' : 'background.paper',
          border: darkMode === 1 ? '1px solid #2a2a2a' : 'none'
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2} mb={3}>
          <ArrowForwardIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Typography variant="h5" sx={{ color: darkMode === 1 ? '#e8e8e8' : '#2c3e50' }}>
            Flujo Completo (Paso a Paso)
          </Typography>
        </Stack>
        <Grid container spacing={2}>
          {pasosFlujo.map((paso) => (
            <Grid item xs={12} key={paso.numero}>
              <Card 
                sx={{ 
                  bgcolor: darkMode === 1 ? '#1a1a1a' : '#f8f9fa',
                  border: darkMode === 1 ? '1px solid #2f2f2f' : '1px solid #e0e0e0',
                  borderRadius: 2
                }}
              >
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box
                      sx={{
                        minWidth: 40,
                        height: 40,
                        borderRadius: '50%',
                        bgcolor: '#4070F4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '1.2rem'
                      }}
                    >
                      {paso.numero}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography 
                        variant="h6" 
                        gutterBottom
                        sx={{ 
                          color: darkMode === 1 ? '#e8e8e8' : '#2c3e50',
                          fontWeight: 'bold'
                        }}
                      >
                        {paso.titulo}
                      </Typography>
                      {Array.isArray(paso.descripcion) ? (
                        <Box component="ul" sx={{ m: 0, pl: 3, color: darkMode === 1 ? '#c0c0c0' : '#666' }}>
                          {paso.descripcion.map((item, idx) => (
                            <Typography 
                              key={idx} 
                              component="li" 
                              variant="body1"
                              sx={{ mb: 0.5 }}
                            >
                              {item}
                            </Typography>
                          ))}
                        </Box>
                      ) : (
                        <Typography 
                          variant="body1"
                          sx={{ color: darkMode === 1 ? '#c0c0c0' : '#666' }}
                        >
                          {paso.descripcion}
                        </Typography>
                      )}
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
              {paso.numero < pasosFlujo.length && (
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 1 }}>
                  <ArrowDownwardIcon 
                    sx={{ 
                      color: darkMode === 1 ? '#4a4a4a' : '#999',
                      fontSize: 30 
                    }} 
                  />
                </Box>
              )}
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Diagrama de Arquitectura */}
      <Paper 
        elevation={2} 
        sx={{ 
          p: 4, 
          borderRadius: 2, 
          bgcolor: darkMode === 1 ? '#151515' : 'background.paper',
          border: darkMode === 1 ? '1px solid #2a2a2a' : 'none'
        }}
      >
        <Typography 
          variant="h5" 
          gutterBottom 
          sx={{ 
            color: darkMode === 1 ? '#e8e8e8' : '#2c3e50',
            mb: 4,
            fontWeight: 'bold'
          }}
        >
          Arquitectura General
        </Typography>

        {/* SERVIDOR PERSONAL - API1 */}
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              border: darkMode === 1 ? '2px dashed #4a5568' : '2px dashed #cbd5e0',
              borderRadius: 2,
              p: 3,
              bgcolor: darkMode === 1 ? '#1a1a1a' : '#f8f9fa'
            }}
          >
            <Typography 
              variant="h6" 
              sx={{ 
                color: darkMode === 1 ? '#a0a0a0' : '#666',
                mb: 2,
                textAlign: 'center',
                fontWeight: 'bold'
              }}
            >
              SERVIDOR PERSONAL
            </Typography>
            <Card
              sx={{
                bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
                border: `2px solid ${apis[0].color}`,
                borderRadius: 2
              }}
            >
              <CardContent>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: apis[0].color,
                    fontWeight: 'bold',
                    mb: 1
                  }}
                >
                  {apis[0].nombre} - BARPE Libro
                </Typography>
                <Box component="ul" sx={{ m: 0, pl: 2, color: darkMode === 1 ? '#c0c0c0' : '#666' }}>
                  <Typography component="li" variant="body2">Gestiona libros PDF</Typography>
                  <Typography component="li" variant="body2">Separa PDFs en páginas</Typography>
                  <Typography component="li" variant="body2">Almacena resultados en MySQL</Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
            <ArrowDownwardIcon 
              sx={{ 
                color: darkMode === 1 ? '#4a4a4a' : '#999',
                fontSize: 30 
              }} 
            />
          </Box>
          <Typography 
            variant="body2" 
            sx={{ 
              textAlign: 'center',
              color: darkMode === 1 ? '#888' : '#666',
              fontStyle: 'italic'
            }}
          >
            Envía páginas PDF
          </Typography>
        </Box>

        {/* SERVIDOR CON GPUs - API2, API3, API4, API5 */}
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              border: darkMode === 1 ? '2px dashed #4a5568' : '2px dashed #cbd5e0',
              borderRadius: 2,
              p: 3,
              bgcolor: darkMode === 1 ? '#1a1a1a' : '#f8f9fa'
            }}
          >
            <Typography 
              variant="h6" 
              sx={{ 
                color: darkMode === 1 ? '#a0a0a0' : '#666',
                mb: 3,
                textAlign: 'center',
                fontWeight: 'bold'
              }}
            >
              SERVIDOR CON GPUs (RTX A6000, etc.)
            </Typography>
            
            {/* API2 - Orquestador */}
            <Card
              sx={{
                bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
                border: `2px solid ${apis[1].color}`,
                borderRadius: 2,
                mb: 3
              }}
            >
              <CardContent>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: apis[1].color,
                    fontWeight: 'bold',
                    mb: 1
                  }}
                >
                  {apis[1].nombre} - DATACRUNCH Páginas (ORQUESTADOR)
                </Typography>
                <Box component="ul" sx={{ m: 0, pl: 2, color: darkMode === 1 ? '#c0c0c0' : '#666' }}>
                  <Typography component="li" variant="body2">Convierte PDF → PNG (600 DPI)</Typography>
                  <Typography component="li" variant="body2">Coordina todas las APIs</Typography>
                </Box>
              </CardContent>
            </Card>

            {/* APIs Secundarias */}
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
                    border: `2px solid ${apis[2].color}`,
                    borderRadius: 2,
                    height: '100%'
                  }}
                >
                  <CardContent>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: apis[2].color,
                        fontWeight: 'bold',
                        mb: 1
                      }}
                    >
                      {apis[2].nombre} Clasificador
                    </Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: darkMode === 1 ? '#888' : '#999',
                        fontStyle: 'italic'
                      }}
                    >
                      (Red Neur.)
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
                    border: `2px solid ${apis[3].color}`,
                    borderRadius: 2,
                    height: '100%'
                  }}
                >
                  <CardContent>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: apis[3].color,
                        fontWeight: 'bold',
                        mb: 1
                      }}
                    >
                      {apis[3].nombre} DeepSeek OCR
                    </Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: darkMode === 1 ? '#888' : '#999',
                        fontStyle: 'italic'
                      }}
                    >
                      (OCR texto)
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card
                  sx={{
                    bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
                    border: `2px solid ${apis[4].color}`,
                    borderRadius: 2,
                    height: '100%'
                  }}
                >
                  <CardContent>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        color: apis[4].color,
                        fontWeight: 'bold',
                        mb: 1
                      }}
                    >
                      {apis[4].nombre} Gemini
                    </Typography>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: darkMode === 1 ? '#888' : '#999',
                        fontStyle: 'italic'
                      }}
                    >
                      Descripciones
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* APIs de Validación y Corrección - API6, API8, API9 */}
        <Box>
          <Typography 
            variant="h6" 
            sx={{ 
              color: darkMode === 1 ? '#a0a0a0' : '#666',
              mb: 3,
              textAlign: 'center',
              fontWeight: 'bold'
            }}
          >
            APIs de Validación y Corrección
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
                  border: `2px solid ${apis[5].color}`,
                  borderRadius: 2,
                  height: '100%'
                }}
              >
                <CardContent>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      color: apis[5].color,
                      fontWeight: 'bold',
                      mb: 1
                    }}
                  >
                    {apis[5].nombre} Validador
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#c0c0c0' : '#666'
                    }}
                  >
                    Descripciones
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
                  border: `2px solid ${apis[6].color}`,
                  borderRadius: 2,
                  height: '100%'
                }}
              >
                <CardContent>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      color: apis[6].color,
                      fontWeight: 'bold',
                      mb: 1
                    }}
                  >
                    {apis[6].nombre} Gemini OCR
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#c0c0c0' : '#666'
                    }}
                  >
                    (OCR alt.)
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
                  border: `2px solid ${apis[7].color}`,
                  borderRadius: 2,
                  height: '100%'
                }}
              >
                <CardContent>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      color: apis[7].color,
                      fontWeight: 'bold',
                      mb: 1
                    }}
                  >
                    {apis[7].nombre} Corrector
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: darkMode === 1 ? '#c0c0c0' : '#666'
                    }}
                  >
                    Texto
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* MySQL Storage */}
        <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
          <Card
            sx={{
              bgcolor: darkMode === 1 ? '#1f1f1f' : '#ffffff',
              border: `2px solid ${darkMode === 1 ? '#4a5568' : '#cbd5e0'}`,
              borderRadius: 2,
              p: 2,
              minWidth: 200
            }}
          >
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2} justifyContent="center">
                <StorageIcon sx={{ color: darkMode === 1 ? '#888' : '#666', fontSize: 30 }} />
                <Typography 
                  variant="h6" 
                  sx={{ 
                    color: darkMode === 1 ? '#e8e8e8' : '#2c3e50',
                    fontWeight: 'bold'
                  }}
                >
                  MySQL
                </Typography>
              </Stack>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: darkMode === 1 ? '#c0c0c0' : '#666',
                  mt: 1,
                  textAlign: 'center'
                }}
              >
                Almacenamiento de resultados
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Paper>

      {/* Resumen Final */}
      <Paper 
        elevation={2} 
        sx={{ 
          p: 3, 
          borderRadius: 2, 
          bgcolor: darkMode === 1 ? '#151515' : 'background.paper',
          border: darkMode === 1 ? '1px solid #2a2a2a' : 'none'
        }}
      >
        <Typography 
          variant="h6" 
          gutterBottom
          sx={{ 
            color: darkMode === 1 ? '#e8e8e8' : '#2c3e50',
            mb: 2,
            fontWeight: 'bold'
          }}
        >
          Resumen de la Arquitectura
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2, bgcolor: darkMode === 1 ? '#1a1a1a' : '#f0f9ff', borderRadius: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#4070F4', mb: 1 }}>
                8
              </Typography>
              <Typography variant="body2" sx={{ color: darkMode === 1 ? '#c0c0c0' : '#666' }}>
                Microservicios
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2, bgcolor: darkMode === 1 ? '#1a1a1a' : '#f0f9ff', borderRadius: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#22c55e', mb: 1 }}>
                2
              </Typography>
              <Typography variant="body2" sx={{ color: darkMode === 1 ? '#c0c0c0' : '#666' }}>
                Servidores (Personal + GPU)
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ p: 2, bgcolor: darkMode === 1 ? '#1a1a1a' : '#f0f9ff', borderRadius: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#f59e0b', mb: 1 }}>
                1
              </Typography>
              <Typography variant="body2" sx={{ color: darkMode === 1 ? '#c0c0c0' : '#666' }}>
                Base de Datos MySQL
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default Reporte19ENE25;
