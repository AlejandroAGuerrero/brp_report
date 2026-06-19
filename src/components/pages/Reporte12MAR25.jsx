import React, { useContext } from 'react';
import { Box, Typography, Paper, Stack, List, ListItem, ListItemText } from '@mui/material';
import ApiIcon from '@mui/icons-material/Api';
import StorageIcon from '@mui/icons-material/Storage';
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte12MAR25 = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Reporte Ejecutivo - 12/MAR/25
      </Typography>

      {/* Sección de API de Procesamiento de Libros */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ApiIcon />
            <Typography variant="h6">Mejoras en el Procesamiento de Libros</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se han implementado importantes actualizaciones en el sistema de procesamiento de libros, 
            manteniendo la estructura base pero mejorando significativamente su funcionalidad a través 
            de métodos HTTP. Las principales mejoras incluyen:
          </Typography>

          <Box sx={{ 
            bgcolor: '#f0f9ff', 
            borderLeft: '4px solid #3b82f6',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <List>
              <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  1. Detección Automática de Portadas
                </Typography>
                <Typography sx={{ ml: 2, mb: 1 }}>
                  Hemos incorporado un sistema inteligente que:
                </Typography>
                <List sx={{ ml: 2 }}>
                  <ListItem>
                    <Typography>• Analiza las primeras páginas del libro (15-20 páginas)</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Identifica automáticamente cuál es la portada</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Guarda la imagen con un nombre único para su fácil búsqueda</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Tiene una precisión del 95% en sus resultados</Typography>
                  </ListItem>
                </List>
              </ListItem>

              <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  2. Sistema de Seguimiento y Control
                </Typography>
                <Box sx={{ ml: 2 }}>
                  <Typography paragraph>
                    Implementamos tres mejoras importantes:
                  </Typography>
                  <List>
                    <ListItem>
                      <Typography>
                        📊 <strong>Control de Avance:</strong> Actualización en tiempo real del estado de cada página durante su procesamiento
                      </Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>
                        🔍 <strong>Registro de Errores:</strong> Sistema que detecta y registra cuando hay problemas en las consultas al modelo de IA
                      </Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>
                        🔄 <strong>Reprocesamiento Inteligente:</strong> Sistema automático que detecta páginas con errores y las procesa nuevamente
                      </Typography>
                    </ListItem>
                  </List>
                </Box>
              </ListItem>
            </List>
          </Box>

          {/* Sección de Alojamiento */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <CloudDoneIcon color="primary" />
              <Typography variant="h6">Despliegue e Infraestructura</Typography>
            </Stack>

            <Typography paragraph>
              La API ha sido desplegada exitosamente en el servidor BARPE (10.185), realizando las siguientes 
              adaptaciones técnicas:
            </Typography>

            <Box sx={{ 
              bgcolor: '#f3f4f6',
              p: 2,
              borderRadius: 2,
              my: 2
            }}>
              <List>
                <ListItem>• Actualización de Python 3.8 a 3.9.21</ListItem>
                <ListItem>• Configuración de entorno virtual</ListItem>
                <ListItem>• Instalación de dependencias específicas</ListItem>
                <ListItem>• Base de datos alojada en AWS con conexión configurada</ListItem>
              </List>
            </Box>

            <Typography variant="subtitle1" color="error" sx={{ mt: 2 }}>
              Nota Importante: Actualmente operando con 9 API keys alternativas mientras se gestiona 
              la API key definitiva con el soporte técnico de Google.
            </Typography>
          </Box>

          {/* Sección de Métodos de Consulta */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <StorageIcon color="primary" />
              <Typography variant="h6">Métodos de Consulta Implementados</Typography>
            </Stack>

            <Box sx={{ 
              bgcolor: '#f0f9ff', 
              p: 2,
              borderRadius: 2,
              my: 2
            }}>
              <List>
                <ListItem>✔ Consultas de Identificación
                  <List>
                    <ListItem>• Obtención de ID de libro por digest o ID externo</ListItem>
                    <ListItem>• Obtención de IDs de páginas por ID de libro</ListItem>
                  </List>
                </ListItem>
                <ListItem>✔ Consultas de Contenido
                  <List>
                    <ListItem>• OCR de página específica</ListItem>
                    <ListItem>• Descripciones de imágenes por página</ListItem>
                    <ListItem>• Tipo de página específica</ListItem>
                  </List>
                </ListItem>
                <ListItem>✔ Métricas de Procesamiento
                  <List>
                    <ListItem>• Conteo de libros y páginas (exitosos/fallidos)</ListItem>
                    <ListItem>• Estadísticas de peticiones</ListItem>
                    <ListItem>• Análisis de costos por fecha, modelo, libro y página</ListItem>
                  </List>
                </ListItem>
              </List>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte12MAR25;
