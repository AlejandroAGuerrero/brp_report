import React, { useState, useContext } from 'react';
import { 
  Typography, Box, Paper, Stack, Grid, Card, CardContent, CardHeader, 
  LinearProgress, Divider, Chip, Collapse, IconButton, Avatar, 
  useTheme, Tabs, Tab, Fade, CircularProgress
} from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import MemoryIcon from '@mui/icons-material/Memory';
import ModelTrainingIcon from '@mui/icons-material/ModelTraining';
import BackupTableIcon from '@mui/icons-material/BackupTable';
import StorageIcon from '@mui/icons-material/Storage';
import PsychologyIcon from '@mui/icons-material/Psychology';
import InsightsIcon from '@mui/icons-material/Insights';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import SpeedIcon from '@mui/icons-material/Speed';
import TimelineIcon from '@mui/icons-material/Timeline';
import TuneIcon from '@mui/icons-material/Tune';
import PieChartIcon from '@mui/icons-material/PieChart';
import BoltIcon from '@mui/icons-material/Bolt';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const ValorAgregado = () => {
  const theme = useTheme();
  const { darkMode } = useContext(ThemeContext);
  const [activeTab, setActiveTab] = useState(0);
  const [expanded, setExpanded] = useState({
    modelosIA: true,
    procesamiento: true,
    busqueda: true,
    innovaciones: true
  });

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleExpandClick = (section) => {
    setExpanded({
      ...expanded,
      [section]: !expanded[section]
    });
  };

  const ExpandMore = ({ section, expanded, children }) => (
    <IconButton
      onClick={() => handleExpandClick(section)}
      sx={{
        transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: theme.transitions.create('transform', {
          duration: theme.transitions.duration.shortest,
        }),
      }}
    >
      {children}
    </IconButton>
  );

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 4
      }}>
        {/* Cabecera */}
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
            ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
            : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          <Avatar sx={{ 
            bgcolor: darkMode === 1 ? '#333' : 'white', 
            color: darkMode === 1 ? '#90caf9' : '#4070F4', 
            width: 70, 
            height: 70,
            mb: 2
          }}>
            <SmartToyIcon sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h4" gutterBottom>Incorporación Tecnológica de BARPE</Typography>
          <Typography variant="subtitle1">
            Detalles técnicos y tecnologías empleadas en la plataforma
          </Typography>
        </Box>

        {/* Sistema de Pestañas */}
        <Tabs 
          value={activeTab} 
          onChange={handleTabChange} 
          variant="fullWidth" 
          sx={{ 
            borderBottom: 1, 
            borderColor: 'divider',
            bgcolor: darkMode === 1 ? '#2c2c2c' : '#f5f7ff'
          }}
        >
          <Tab 
            icon={<ModelTrainingIcon />} 
            label="Modelos IA" 
            sx={{ 
              fontWeight: 'bold',
              color: darkMode === 1 ? '#bdbdbd' : 'inherit',
              '&.Mui-selected': { color: darkMode === 1 ? '#90caf9' : '#4070F4' } 
            }} 
          />
          <Tab 
            icon={<BackupTableIcon />} 
            label="Procesamiento" 
            sx={{ 
              fontWeight: 'bold',
              color: darkMode === 1 ? '#bdbdbd' : 'inherit',
              '&.Mui-selected': { color: darkMode === 1 ? '#90caf9' : '#4070F4' }  
            }} 
          />
          <Tab 
            icon={<StorageIcon />} 
            label="Búsqueda Semántica" 
            sx={{ 
              fontWeight: 'bold',
              color: darkMode === 1 ? '#bdbdbd' : 'inherit',
              '&.Mui-selected': { color: darkMode === 1 ? '#90caf9' : '#4070F4' }  
            }} 
          />
          <Tab 
            icon={<InsightsIcon />} 
            label="Innovaciones" 
            sx={{ 
              fontWeight: 'bold',
              color: darkMode === 1 ? '#bdbdbd' : 'inherit',
              '&.Mui-selected': { color: darkMode === 1 ? '#90caf9' : '#4070F4' }  
            }} 
          />
        </Tabs>

        {/* Contenido por pestañas */}
        <Box sx={{ p: 0 }}>
          {/* MODELOS IA */}
          <TabPanel value={activeTab} index={0}>
            <ModelosIAContent />
          </TabPanel>

          {/* PROCESAMIENTO */}
          <TabPanel value={activeTab} index={1}>
            <ProcesamientoContent />
          </TabPanel>

          {/* BÚSQUEDA SEMÁNTICA */}
          <TabPanel value={activeTab} index={2}>
            <BusquedaSemanticaContent />
          </TabPanel>

          {/* INNOVACIONES */}
          <TabPanel value={activeTab} index={3}>
            <InnovacionesContent />
          </TabPanel>
        </Box>
      </Paper>
    </Box>
  );
};

// Componente para las pestañas
const TabPanel = ({ children, value, index, ...other }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      {...other}
    >
      {value === index && (
        <Fade in={value === index}>
          <Box sx={{ p: 3 }}>{children}</Box>
        </Fade>
      )}
    </div>
  );
};

// Componente para Modelos IA
const ModelosIAContent = () => {
  const { darkMode } = useContext(ThemeContext);
  
  return (
    <>
      <Typography variant="h5" gutterBottom sx={{ 
        borderLeft: '4px solid #4070F4',
        pl: 2,
        color: darkMode === 1 ? '#e0e0e0' : '#2c3e50'
      }}>
        Modelos de IA Implementados
      </Typography>
      
      <Typography paragraph sx={{ mb: 3 }}>
        El proyecto ha evolucionado en su implementación de modelos de inteligencia artificial, mejorando
        constantemente sus capacidades para ofrecer resultados más precisos y eficientes.
      </Typography>
      
      <Grid container spacing={3}>
        {/* GPT-4o Card */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ 
            height: '100%',
            borderRadius: 3,
            transition: 'transform 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)'
            }
          }}>
            <CardHeader
              avatar={
                <Avatar sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#f0f8ff' 
                }}>
                  <ModelTrainingIcon sx={{ 
                    color: darkMode === 1 ? '#90caf9' : '#1565C0' 
                  }}/>
                </Avatar>
              }
              title={<Typography variant="h6">OpenAI GPT-4o</Typography>}
              subheader="Fase inicial"
              sx={{ 
                bgcolor: darkMode === 1 ? '#1e2a3a' : '#e3f2fd', 
                borderBottom: `1px solid ${darkMode === 1 ? '#444' : '#bbdefb'}`
              }}
            />
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Implementación y funcionalidades:
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Análisis inicial de documentos y clasificación temática</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">OCR avanzado y corrección contextual</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Procesamiento básico de imágenes y elementos visuales</Typography>
                </Stack>
              </Box>
              
              <Divider sx={{ my: 2 }}/>
              
              <Typography variant="subtitle2" gutterBottom>
                Efectividad tras entrenamiento:
              </Typography>
              
              <Box sx={{ mb: 1, mt: 2 }}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography variant="body2">Transcripción</Typography>
                  <Typography variant="body2" color="primary">92%</Typography>
                </Stack>
                <LinearProgress 
                  variant="determinate" 
                  value={92} 
                  sx={{ 
                    height: 10, 
                    borderRadius: 5,
                    bgcolor: '#e3f2fd',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#1565C0'
                    }
                  }}
                />
              </Box>
              
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography variant="body2">Análisis</Typography>
                  <Typography variant="body2" color="primary">95%</Typography>
                </Stack>
                <LinearProgress 
                  variant="determinate" 
                  value={95} 
                  sx={{ 
                    height: 10, 
                    borderRadius: 5,
                    bgcolor: '#e3f2fd',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#1565C0'
                    }
                  }}
                />
              </Box>
              
              <Chip 
                icon={<TuneIcon />} 
                label="3 entrenamientos realizados" 
                size="small"
                sx={{ 
                  bgcolor: '#e8eaf6', 
                  color: '#3949ab'
                }} 
              />
            </CardContent>
          </Card>
        </Grid>
        
        {/* Gemini Flash Card */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ 
            height: '100%',
            borderRadius: 3,
            transition: 'transform 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)'
            }
          }}>
            <CardHeader
              avatar={
                <Avatar sx={{ bgcolor: '#f3e8ff' }}>
                  <BoltIcon sx={{ color: '#7b1fa2' }}/>
                </Avatar>
              }
              title={<Typography variant="h6">Gemini Flash-1.5</Typography>}
              subheader="Fase actual"
              sx={{ 
                bgcolor: '#f3e5f5', 
                borderBottom: '1px solid #e1bee7'
              }}
            />
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Mejoras implementadas:
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Efectividad alta sin entrenamiento específico</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Análisis más detallado de elementos visuales y artísticos</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Optimización de costos de procesamiento</Typography>
                </Stack>
              </Box>
              
              <Divider sx={{ my: 2 }}/>
              
              <Typography variant="subtitle2" gutterBottom>
                Efectividad sin entrenamiento:
              </Typography>
              
              <Box sx={{ mb: 1, mt: 2 }}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography variant="body2">Precisión</Typography>
                  <Typography variant="body2" color="secondary">93%</Typography>
                </Stack>
                <LinearProgress 
                  variant="determinate" 
                  value={93} 
                  sx={{ 
                    height: 10, 
                    borderRadius: 5,
                    bgcolor: '#f3e5f5',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#9c27b0'
                    }
                  }}
                />
              </Box>
              
              <Chip 
                icon={<SpeedIcon />} 
                label="Rendimiento optimizado" 
                size="small"
                sx={{ 
                  bgcolor: '#fce4ec', 
                  color: '#c2185b'
                }} 
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
};

// Componente de Procesamiento
const ProcesamientoContent = () => {
  const { darkMode } = useContext(ThemeContext);
  
  return (
    <>
      <Typography variant="h5" gutterBottom sx={{ 
        borderLeft: '4px solid #4070F4',
        pl: 2,
        color: darkMode === 1 ? '#e0e0e0' : '#2c3e50'
      }}>
        Procesamiento de Documentos
      </Typography>
      
      <Typography paragraph sx={{ mb: 3 }}>
        El procesamiento de documentos es una parte fundamental del sistema, permitiendo convertir
        documentos físicos en información digital estructurada para su análisis y búsqueda.
      </Typography>
      
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ 
            height: '100%',
            borderRadius: 3,
            transition: 'transform 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)'
            }
          }}>
              <CardHeader
                avatar={
                <Avatar sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#f0f8ff' 
                }}>
                  <AutoStoriesIcon sx={{ 
                    color: darkMode === 1 ? '#90caf9' : '#1565C0' 
                  }}/>
                  </Avatar>
                }
              title={<Typography variant="h6">Digitalización</Typography>}
              subheader="Primera fase"
              sx={{ 
                bgcolor: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
                borderBottom: `1px solid ${darkMode === 1 ? '#444' : '#bbdefb'}`
              }}
              />
              <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Estadísticas de procesamiento:
                      </Typography>
                  
              <Box sx={{ mb: 2, mt: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Precisión</Typography>
                  <Typography variant="body2" sx={{ color: '#4070F4', fontWeight: 'bold' }}>96%</Typography>
                    </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={96} 
                  sx={{ 
                    height: 8, 
                    borderRadius: 4,
                    mb: 2,
                    bgcolor: darkMode === 1 ? '#333' : '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#4070F4'
                    }
                  }}
                />
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Velocidad</Typography>
                  <Typography variant="body2" sx={{ color: '#4070F4', fontWeight: 'bold' }}>250 pág/h</Typography>
                    </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={82} 
                  sx={{ 
                    height: 8, 
                    borderRadius: 4,
                    mb: 2,
                    bgcolor: darkMode === 1 ? '#333' : '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#4070F4'
                    }
                  }}
                />
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Calidad OCR</Typography>
                  <Typography variant="body2" sx={{ color: '#4070F4', fontWeight: 'bold' }}>93%</Typography>
                    </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={93} 
                  sx={{ 
                    height: 8, 
                    borderRadius: 4,
                    bgcolor: darkMode === 1 ? '#333' : '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: '#4070F4'
                    }
                  }}
                />
                  </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ 
            height: '100%',
            borderRadius: 3,
            transition: 'transform 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)'
            }
          }}>
              <CardHeader
                avatar={
                <Avatar sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#f0f8ff' 
                }}>
                  <TuneIcon sx={{ 
                    color: darkMode === 1 ? '#90caf9' : '#1565C0' 
                  }}/>
                  </Avatar>
                }
              title={<Typography variant="h6">Procesamiento</Typography>}
              subheader="Segunda fase"
              sx={{ 
                bgcolor: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
                borderBottom: `1px solid ${darkMode === 1 ? '#444' : '#bbdefb'}`
              }}
              />
              <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Métricas de rendimiento:
                  </Typography>
                  
              <Box sx={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', my: 2 }}>
                <CircularProgressWithLabel value={92} />
                <CircularProgressWithLabel value={85} />
                <CircularProgressWithLabel value={78} />
              </Box>
              
              <Box sx={{ mt: 3 }}>
                <Typography variant="body2" sx={{ mb: 1 }}>Tecnologías utilizadas:</Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip 
                    label="Tesseract OCR" 
                      size="small"
                    sx={{ 
                      mb: 1,
                      bgcolor: darkMode === 1 ? '#333' : '#e3f2fd',
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                    }} 
                    />
                    <Chip 
                    label="OpenCV" 
                      size="small"
                    sx={{ 
                      mb: 1,
                      bgcolor: darkMode === 1 ? '#333' : '#e3f2fd',
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                    }} 
                  />
                  <Chip 
                    label="PyPDF2" 
                    size="small" 
                    sx={{ 
                      mb: 1,
                      bgcolor: darkMode === 1 ? '#333' : '#e3f2fd',
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                    }} 
                  />
                  <Chip 
                    label="Spacy NLP" 
                    size="small" 
                    sx={{ 
                      mb: 1,
                      bgcolor: darkMode === 1 ? '#333' : '#e3f2fd',
                      color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                    }} 
                    />
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
    </>
  );
};

// Componente de progreso circular con etiqueta
const CircularProgressWithLabel = ({ value, size = 40 }) => {
  const { darkMode } = useContext(ThemeContext);
  
  return (
    <Box
      sx={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        mx: 1,
        mb: 2
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CircularProgress
          variant="determinate"
          value={100}
          size={80}
          thickness={3}
          sx={{
            color: darkMode === 1 ? '#333' : '#f5f5f5',
            position: 'absolute',
            left: 0,
          }}
        />
        <CircularProgress
          variant="determinate"
          value={value}
          size={80}
          thickness={3}
          sx={{ color: '#4070F4' }}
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
          <Typography variant="caption" component="div" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
          {`${Math.round(value)}%`}
        </Typography>
      </Box>
      </Box>
      <Typography variant="caption" sx={{ mt: 1 }}>
        {value > 90 ? 'Excelente' : value > 80 ? 'Muy bueno' : 'Bueno'}
      </Typography>
    </Box>
  );
};

// Componente de Búsqueda Semántica
const BusquedaSemanticaContent = () => {
  const { darkMode } = useContext(ThemeContext);
  
  return (
    <>
      <Typography variant="h5" gutterBottom sx={{ 
        borderLeft: '4px solid #4070F4',
        pl: 2,
        color: darkMode === 1 ? '#e0e0e0' : '#2c3e50'
      }}>
        Sistema de Búsqueda Semántica
      </Typography>
      
      <Typography paragraph sx={{ mb: 3 }}>
        El sistema de búsqueda semántica permite encontrar información relevante basada en el
        significado del contenido, más allá de las coincidencias exactas de palabras clave.
            </Typography>
            
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ 
            height: '100%',
            borderRadius: 3,
            transition: 'transform 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)'
            }
          }}>
            <CardHeader
              avatar={
                <Avatar sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#f0f8ff' 
                }}>
                  <MemoryIcon sx={{ 
                    color: darkMode === 1 ? '#90caf9' : '#1565C0' 
                  }}/>
                </Avatar>
              }
              title={<Typography variant="h6">Embeddings</Typography>}
              subheader="Conversión vectorial"
              sx={{ 
                bgcolor: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
                borderBottom: `1px solid ${darkMode === 1 ? '#444' : '#bbdefb'}`
              }}
            />
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Características:
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Transformación de texto a vectores de 1536 dimensiones</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Preservación del significado semántico y contextual</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Tecnología basada en modelos avanzados de IA</Typography>
                </Stack>
                      </Box>
                
              <Divider sx={{ my: 2 }}/>
              
              <Typography variant="body2" sx={{ mb: 1 }}>Powered by:</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip 
                  label="Cohere" 
                  size="small" 
                  sx={{ 
                    mb: 1,
                    bgcolor: darkMode === 1 ? '#333' : '#e3f2fd',
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }} 
                />
                <Chip 
                  label="Embedding v3" 
                  size="small" 
                  sx={{ 
                    mb: 1,
                    bgcolor: darkMode === 1 ? '#333' : '#e3f2fd',
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }} 
                />
              </Stack>
            </CardContent>
          </Card>
          </Grid>
        
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ 
            height: '100%',
            borderRadius: 3,
            transition: 'transform 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)'
            }
          }}>
            <CardHeader
              avatar={
                  <Avatar sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#f0f8ff' 
                }}>
                  <StorageIcon sx={{ 
                    color: darkMode === 1 ? '#90caf9' : '#1565C0' 
                  }}/>
                  </Avatar>
              }
              title={<Typography variant="h6">Almacenamiento Vectorial</Typography>}
              subheader="Base de datos vectorial"
              sx={{ 
                bgcolor: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
                borderBottom: `1px solid ${darkMode === 1 ? '#444' : '#bbdefb'}`
              }}
            />
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Ventajas:
                  </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Búsqueda ultrarápida por similitud semántica</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Escalabilidad para millones de documentos</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Optimización para consultas complejas</Typography>
                </Stack>
                </Box>
              
              <Divider sx={{ my: 2 }}/>
              
              <Typography variant="body2" sx={{ mb: 1 }}>Implementado con:</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <Chip 
                  label="Pinecone" 
                  size="small" 
                  sx={{ 
                    mb: 1,
                    bgcolor: darkMode === 1 ? '#333' : '#e3f2fd',
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }} 
                />
                <Chip 
                  label="Cosine Similarity" 
                  size="small" 
                  sx={{ 
                    mb: 1,
                    bgcolor: darkMode === 1 ? '#333' : '#e3f2fd',
                    color: darkMode === 1 ? '#e0e0e0' : 'inherit'
                  }} 
                />
              </Stack>
        </CardContent>
      </Card>
        </Grid>
      </Grid>
    </>
  );
};

// Componente de Innovaciones
const InnovacionesContent = () => {
  const { darkMode } = useContext(ThemeContext);
  
  return (
    <>
      <Typography variant="h5" gutterBottom sx={{ 
        borderLeft: '4px solid #4070F4',
        pl: 2,
        color: darkMode === 1 ? '#e0e0e0' : '#2c3e50'
      }}>
        Innovaciones Tecnológicas
      </Typography>
      
      <Typography paragraph sx={{ mb: 3 }}>
        Las innovaciones implementadas en el sistema permiten mejorar la experiencia del usuario y
        maximizar la eficiencia en la recuperación de información relevante.
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ 
            height: '100%',
        borderRadius: 3, 
            transition: 'transform 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)'
            }
      }}>
            <CardHeader
              avatar={
                <Avatar sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#f0f8ff' 
                }}>
                  <PsychologyIcon sx={{ 
                    color: darkMode === 1 ? '#90caf9' : '#1565C0' 
                  }}/>
                </Avatar>
              }
              title={<Typography variant="h6">Re-ranking</Typography>}
              subheader="Refinamiento de resultados"
              sx={{ 
                bgcolor: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
                borderBottom: `1px solid ${darkMode === 1 ? '#444' : '#bbdefb'}`
                  }} 
                />
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Funcionamiento:
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                    <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Reordenamiento inteligente de resultados de búsqueda</Typography>
                  </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                    <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Mejora la precisión hasta un 35% sobre la búsqueda básica</Typography>
                  </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                    <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Análisis profundo de la relevancia contextual</Typography>
                  </Stack>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ 
            height: '100%',
            borderRadius: 3,
            transition: 'transform 0.3s',
            '&:hover': {
              transform: 'translateY(-5px)'
            }
          }}>
            <CardHeader
              avatar={
                <Avatar sx={{ 
                  bgcolor: darkMode === 1 ? '#1e2a3a' : '#f0f8ff' 
                }}>
                  <RocketLaunchIcon sx={{ 
                    color: darkMode === 1 ? '#90caf9' : '#1565C0' 
                  }}/>
                </Avatar>
              }
              title={<Typography variant="h6">Rendimiento Optimizado</Typography>}
              subheader="Arquitectura escalable"
              sx={{ 
                bgcolor: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
                borderBottom: `1px solid ${darkMode === 1 ? '#444' : '#bbdefb'}`
              }}
            />
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Características técnicas:
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                    <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Balanceo de carga y sistemas distribuidos</Typography>
                  </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Recuperación de resultados en menos de 100ms</Typography>
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ color: '#4caf50', fontSize: 20 }} />
                  <Typography variant="body2">Infraestructura cloud escalable automáticamente</Typography>
                </Stack>
              </Box>
        </CardContent>
      </Card>
        </Grid>
      </Grid>
    </>
  );
};

export default ValorAgregado;
