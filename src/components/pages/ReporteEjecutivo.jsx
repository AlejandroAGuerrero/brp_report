import React, { useEffect, useContext } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Divider, 
  Grid, 
  Stack, 
  Chip,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BuildIcon from '@mui/icons-material/Build';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import StorageIcon from '@mui/icons-material/Storage';
import CloudIcon from '@mui/icons-material/Cloud';
import SearchIcon from '@mui/icons-material/Search';
import PsychologyIcon from '@mui/icons-material/Psychology';
import TimelineIcon from '@mui/icons-material/Timeline';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import { ThemeContext } from '../../context/ThemeContext';

const ReporteEjecutivo = () => {
  const { darkMode } = useContext(ThemeContext);
  useEffect(() => {
    // Asegurarse de que el scroll se resetee cuando el componente se monte
    const mainElement = document.querySelector('main');
    if (mainElement) {
      requestAnimationFrame(() => {
        mainElement.scrollTop = 0;
      });
    }
  }, []);

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Encabezado */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          borderRadius: 2, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white',
          mb: 3
        }}
      >
        <Typography variant="h3" gutterBottom>Proyecto BARPE Digital Library</Typography>
        <Typography variant="h6" sx={{ opacity: 0.9 }}>
          Biblioteca de Arte Digital
        </Typography>
        <Typography variant="subtitle1" sx={{ mt: 2, opacity: 0.8 }}>
          Reporte Ejecutivo - Estado del Proyecto
        </Typography>
      </Paper>

      {/* Sección 1: Visión General */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <DescriptionIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Box>
            <Typography variant="h5" gutterBottom>Visión General del Proyecto</Typography>
            <Typography paragraph>
              BARPE AI evoluciona a partir del proyecto inicial de digitalización del acervo bibliográfico. 
              Esta nueva fase se centra en crear una biblioteca digital de arte incorporando tecnologías de inteligencia artificial,
              y busqueda semántica, permitiendo explorar e investigar contenidos artísticos de forma 
              más intuitiva y eficiente. El sistema incorpora inteligencia artificial, procesamiento de 
              lenguaje natural y tecnología de vectores para enriquecer la experiencia de descubrimiento, 
              beneficiando tanto a investigadores como a entusiastas del arte.
            </Typography>
            
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" color="primary" gutterBottom>Objetivos Principales</Typography>
                    <List dense>
                      <ListItem>
                        <ListItemIcon><AutorenewIcon color="warning" /></ListItemIcon>
                        <ListItemText primary="Limpieza y transcripción de textos con una precisión de 95% respecto al contenido original" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="Detección del 98% de imágenes dentro de las páginas de los libros" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="Obtener descripciones de imágenes con un porcentaje de precisión del 90%" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="Transformación de contenido de los libros digitales a representaciones vectoriales" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="Crear un sistema en Internet seguro y capaz de crecer según las necesidades del proyecto" />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" color="primary" gutterBottom>Valor Añadido</Typography>
                    <List dense>
                      <ListItem>
                        <ListItemIcon><RocketLaunchIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Búsqueda basada en significado en lugar de palabras clave" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><RocketLaunchIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Descubrimiento de relaciones entre conceptos" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><RocketLaunchIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Reordenamiento inteligente de resultados de búsqueda" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><RocketLaunchIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Procesamiento eficiente de documentos históricos mediante OCR" />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </Paper>

      {/* Sección 2: Arquitectura Tecnológica */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <ArchitectureIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Box>
            <Typography variant="h5" gutterBottom>Arquitectura Tecnológica</Typography>
            
            <Typography paragraph>
              El proyecto está construido sobre una arquitectura moderna basada en servicios cloud,
              utilizando tecnologías de vanguardia para cada componente del sistema.
            </Typography>
            
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6} lg={4}>
                <Card sx={{ height: '100%', bgcolor: '#f8f9fa' }}>
                  <CardContent>
                    <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                      <CloudIcon color="primary" />
                      <Typography variant="h6">Infraestructura Cloud</Typography>
                    </Stack>
                    <Divider sx={{ mb: 2 }} />
                    <List dense>
                      <ListItem>
                        <ListItemText 
                          primary="Amazon EC2" 
                          secondary="Infraestructura computacional que aloja tanto la aplicación como la base de datos del sistema" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Amazon RDS" 
                          secondary="Solución inicialmente evaluada para gestión de datos que posteriormente fue consolidada en Amazon EC2" 
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={6} lg={4}>
                <Card sx={{ height: '100%', bgcolor: '#f8f9fa' }}>
                  <CardContent>
                    <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                      <StorageIcon color="primary" />
                      <Typography variant="h6">Bases de Datos Especializadas</Typography>
                    </Stack>
                    <Divider sx={{ mb: 2 }} />
                    <List dense>
                      <ListItem>
                        <ListItemText 
                          primary="Pinecone" 
                          secondary="Almacenamiento optimizado para representaciones vectoriales del contenido de los libros" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Neo4j" 
                          secondary="Planificada implementación de base de datos de grafos para estructurar relaciones entre entidades" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="phpMyAdmin" 
                          secondary="Sistema de gestión para catalogación de libros procesados, resultados OCR y monitoreo de uso de modelos" 
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={6} lg={4}>
                <Card sx={{ height: '100%', bgcolor: '#f8f9fa' }}>
                  <CardContent>
                    <Stack direction="row" spacing={1} alignItems="center" mb={2}>
                      <BuildIcon color="primary" />
                      <Typography variant="h6">Desarrollo</Typography>
                    </Stack>
                    <Divider sx={{ mb: 2 }} />
                    <List dense>
                      <ListItem>
                        <ListItemText 
                          primary="API Node.js" 
                          secondary="Servicios backend que facilitan la recuperación semántica de información a través de la interfaz web" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="React" 
                          secondary="Interfaz de usuario responsive diseñada para optimizar la experiencia de búsqueda semántica" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Python" 
                          secondary="Servicios de procesamiento para análisis de documentos y gestión de recursos de inteligencia artificial" 
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </Paper>

      {/* Sección 3: Componentes de IA */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <SmartToyIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Box>
            <Typography variant="h5" gutterBottom>Componentes de Inteligencia Artificial</Typography>
            
            <Typography paragraph>
              El proyecto integra modelos avanzados de IA para diferentes propósitos, evaluando 
              y utilizando los más adecuados según cada caso de uso.
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined" sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6" color="primary">Modelos de Embeddings</Typography>
                    <Divider sx={{ my: 1 }} />
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
                      <Chip label="Cohere Embed" color="primary" size="small" />
                      <Chip label="Anthropic Embedding" color="primary" size="small" />
                      <Chip label="OpenAI Embeddings" color="primary" size="small" />
                    </Stack>
                    <Typography sx={{ mt: 2 }}>
                      Transforman texto en representaciones vectoriales permitiendo 
                      búsquedas semánticas y comparación de similitud.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Card variant="outlined" sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="h6" color="primary">OCR y Procesamiento</Typography>
                    <Divider sx={{ my: 1 }} />
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
                      <Chip label="Mistral OCR" color="primary" size="small" />
                      <Chip label="Gemini Flash 1.5" color="primary" size="small" />
                    </Stack>
                    <Typography sx={{ mt: 2 }}>
                      Modelos para reconocimiento de texto en documentos escaneados
                      con alta precisión para libros de arte digitales.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" color="primary">Rerank API</Typography>
                    <Divider sx={{ my: 1 }} />
                    <Typography sx={{ mt: 2 }}>
                      Servicio de reordenamiento que mejora los resultados de búsqueda
                      evaluando la relevancia semántica entre consultas y documentos.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" color="primary">Modelos LLM para Asistencia</Typography>
                    <Divider sx={{ my: 1 }} />
                    <Typography sx={{ mt: 2 }}>
                      Integración de modelos de lenguaje para asistir a los investigadores
                      en la exploración y comprensión de recursos académicos.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </Paper>

      {/* Sección 4: Flujo de Procesamiento de Datos */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <TimelineIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Box>
            <Typography variant="h5" gutterBottom>Flujo de Trabajo de Procesamiento de Datos</Typography>
            
            <Box sx={{ my: 2, p: 3, bgcolor: '#f8f9fa', borderRadius: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h6" gutterBottom color="primary">Fase 1</Typography>
                    <Typography variant="subtitle1" gutterBottom>Preparación de Material</Typography>
                    <Box sx={{ mt: 2 }}>
                      <Typography>• Selección de libros para digitalizar</Typography>
                      <Typography>• División del libro en páginas individuales</Typography>
                      <Typography>• Conversión a imágenes de alta calidad</Typography>
                      <Typography>• Extracción del texto mediante inteligencia artificial</Typography>
                      <Typography>• Creación de descripciones para las imágenes encontradas</Typography>
                    </Box>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h6" gutterBottom color="primary">Fase 2</Typography>
                    <Typography variant="subtitle1" gutterBottom>Organización Digital</Typography>
                    <Box sx={{ mt: 2 }}>
                      <Typography>• Registro de información sobre cada libro procesado</Typography>
                      <Typography>• Control del uso de recursos de inteligencia artificial</Typography>
                      <Typography>• Conversión del texto a formato especial para búsquedas</Typography>
                      <Typography>• Almacenamiento organizado según el tema del libro</Typography>
                    </Box>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={4}>
                  <Box sx={{ textAlign: 'center', p: 2 }}>
                    <Typography variant="h6" gutterBottom color="primary">Fase 3</Typography>
                    <Typography variant="subtitle1" gutterBottom>Uso y Alimentación de Datos</Typography>
                    <Box sx={{ mt: 2 }}>
                      <Typography>• Realizar búsquedas usando la interfaz del sitio web</Typography>
                      <Typography>• Consultar información por temas o conceptos</Typography>
                      <Typography>• Descubrir relaciones entre diferentes libros</Typography>
                      <Typography>• Añadir continuamente nuevos libros a la base de datos</Typography>
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Box>
            
            <Typography paragraph sx={{ mt: 2 }}>
              Este proceso paso a paso convierte libros tradicionales en recursos digitales enriquecidos. 
              El uso de inteligencia artificial facilita extraer toda la información importante, mientras que 
              la forma especial de organizar el contenido permite encontrar información por su significado y no solo 
              por palabras exactas. Todo el sistema está diseñado para crecer fácilmente según se añadan 
              más libros a la colección digital.
            </Typography>
          </Box>
        </Stack>
      </Paper>

      {/* Sección 5: Búsqueda Semántica */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <SearchIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Box>
            <Typography variant="h5" gutterBottom>Búsqueda Semántica</Typography>
            
            <Typography paragraph>
              La búsqueda semántica es la funcionalidad central del proyecto, permitiendo a los usuarios
              encontrar información basada en significado y contexto, no solo en coincidencias exactas de palabras.
            </Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%', bgcolor: '#f0f7ff' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">Funcionamiento</Typography>
                    <List dense>
                      <ListItem>
                        <ListItemIcon><CompareArrowsIcon color="primary" /></ListItemIcon>
                        <ListItemText 
                          primary="Vectorización" 
                          secondary="Consultas y documentos convertidos a vectores" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CompareArrowsIcon color="primary" /></ListItemIcon>
                        <ListItemText 
                          primary="Similitud Coseno" 
                          secondary="Mide la cercanía semántica entre vectores" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CompareArrowsIcon color="primary" /></ListItemIcon>
                        <ListItemText 
                          primary="Reordenamiento" 
                          secondary="Refinamiento de relevancia con Rerank API" 
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%', bgcolor: '#f0f7ff' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">Ventajas</Typography>
                    <List dense>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText 
                          primary="Comprensión del contexto" 
                          secondary="Entiende la intención detrás de las consultas" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText 
                          primary="Resultados más relevantes" 
                          secondary="Mayor precisión en las respuestas" 
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText 
                          primary="Descubrimiento" 
                          secondary="Encuentra conexiones no explícitas" 
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </Paper>

      {/* Sección 6: Grafos de Conocimiento */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <AccountTreeIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Box>
            <Typography variant="h5" gutterBottom>Grafos de Conocimiento</Typography>
            
            <Typography paragraph>
              Los grafos de conocimiento complementan la búsqueda semántica, representando 
              relaciones estructuradas entre entidades académicas que permiten navegación 
              contextual y descubrimiento de conocimiento.
            </Typography>
            
            <Box sx={{ 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e9ecef',
              mb: 3
            }}>
              <Typography variant="h6" gutterBottom color="primary">Estructura del Grafo</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Typography fontWeight="bold">Nodos</Typography>
                  <Typography variant="body2" paragraph>
                    • Libros de arte digitales<br />
                    • Conceptos clave<br />
                    • Autores<br />
                    • Instituciones<br />
                    • Temas y categorías
                  </Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography fontWeight="bold">Relaciones</Typography>
                  <Typography variant="body2" paragraph>
                    • Autoría<br />
                    • Citas y referencias<br />
                    • Similitud temática<br />
                    • Pertenencia institucional<br />
                    • Evolución histórica
                  </Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography fontWeight="bold">Propiedades</Typography>
                  <Typography variant="body2" paragraph>
                    • Pesos de relación<br />
                    • Metadatos temporales<br />
                    • Indicadores de relevancia<br />
                    • Clasificaciones jerárquicas<br />
                    • Indicadores de confianza
                  </Typography>
                </Grid>
              </Grid>
            </Box>
            
            <Typography paragraph>
              La integración de Neo4j para grafos de conocimiento con Pinecone para búsqueda vectorial
              crea un sistema híbrido potente que combina la velocidad de la búsqueda por similitud
              con la profundidad de las relaciones estructuradas.
            </Typography>
          </Box>
        </Stack>
      </Paper>

      {/* Sección 7: Estado Actual y Próximos Pasos */}
      <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
        <Stack direction="row" alignItems="flex-start" spacing={2}>
          <PsychologyIcon sx={{ color: '#4070F4', fontSize: 28 }} />
          <Box>
            <Typography variant="h5" gutterBottom>Estado Actual y Próximos Pasos</Typography>
            
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">Logros Alcanzados</Typography>
                    <List dense>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="Infraestructura cloud en AWS implementada y configurada" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="API de backend desarrollada con endpoints funcionales" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="Integración con modelos de embeddings y bases vectoriales" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="Pruebas comparativas de modelos OCR (Mistral vs Gemini)" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><CheckCircleIcon color="success" /></ListItemIcon>
                        <ListItemText primary="Prototipo funcional de búsqueda semántica" />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} md={6}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom color="primary">Próximos Pasos</Typography>
                    <List dense>
                      <ListItem>
                        <ListItemIcon><BuildIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Optimización del pipeline de procesamiento OCR" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><BuildIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Enriquecimiento del grafo de conocimiento" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><BuildIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Mejora de algoritmos de reordenamiento de resultados" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><BuildIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Desarrollo de interfaz avanzada de búsqueda" />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon><BuildIcon color="primary" /></ListItemIcon>
                        <ListItemText primary="Integración de asistente de investigación con IA" />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
            
            <Typography variant="h6" gutterBottom color="primary">
              Visión a Futuro
            </Typography>
            <Typography paragraph>
              El proyecto BARPE aspira a convertirse en un referente en bibliotecas digitales, combinando la riqueza del patrimonio bibliográfico con las tecnologías
              más avanzadas de IA y búsqueda semántica. Con cada fase completada, nos acercamos
              a una plataforma que transformará la manera en que investigadores y usuarios en general
              acceden y descubren conocimiento especializado.
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default ReporteEjecutivo;