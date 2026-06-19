import React, { useContext }  from 'react';
import { Box, Typography, Paper, Stack, List, ListItem, ListItemText } from '@mui/material';
import ApiIcon from '@mui/icons-material/Api';
import StorageIcon from '@mui/icons-material/Storage';
import CloudDoneIcon from '@mui/icons-material/CloudDone';
import PsychologyIcon from '@mui/icons-material/Psychology';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte20MAR25 = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Reporte Ejecutivo - 20/MAR/25
      </Typography>

      {/* Sección de Mistral Fine Tuning */}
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
            <PsychologyIcon />
            <Typography variant="h6">Evaluación de Mistral Fine Tuning</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se ha realizado un análisis exhaustivo sobre las capacidades de entrenamiento de los modelos Mistral 
            para determinar su viabilidad en el proyecto BARPE. Tras consultar la documentación oficial y fuentes 
            especializadas, se presenta el siguiente informe:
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
                  1. Modelos Disponibles para Fine Tuning
                </Typography>
                <Typography sx={{ ml: 2, mb: 1 }}>
                  Según el sistema de Mistral, los únicos modelos que permiten entrenamiento son:
                </Typography>
                <List sx={{ ml: 2 }}>
                  <ListItem>
                    <Typography>• Mistral 7B</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Mistral Small</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Codestral</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Mistral Nemo</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Mistral Large 2</Typography>
                  </ListItem>
                  <ListItem>
                    <Typography>• Mistral 3B</Typography>
                  </ListItem>
                </List>
              </ListItem>

              <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  2. Limitaciones para el Proyecto BARPE
                </Typography>
                <Box sx={{ ml: 2 }}>
                  <Typography paragraph>
                    Identificamos limitaciones importantes para el proyecto:
                  </Typography>
                  <List>
                    <ListItem>
                      <Typography>
                        ⚠️ <strong>Modelos OCR No Entrenables:</strong> Los modelos específicos de OCR requeridos (mistral-ocr-2503-completion) no están disponibles para entrenamiento personalizado.
                      </Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>
                        🔍 <strong>Confirmación Externa:</strong> Esta limitación ha sido verificada mediante consultas a Claude y Perplexity.
                      </Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>
                        📊 <strong>Implicaciones:</strong> No será posible ajustar el comportamiento del modelo OCR para optimizarlo específicamente para los documentos del proyecto BARPE.
                      </Typography>
                    </ListItem>
                  </List>
                </Box>
              </ListItem>
            </List>
          </Box>

          {/* Sección de Fuentes de Información */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <StorageIcon color="primary" />
              <Typography variant="h6">Fuentes de Información</Typography>
            </Stack>

            <Typography paragraph>
              Para confirmar estas limitaciones, se consultaron las siguientes fuentes autorizadas:
            </Typography>

            <Box sx={{ 
              bgcolor: '#f3f4f6',
              p: 2,
              borderRadius: 2,
              my: 2
            }}>
              <List>
                <ListItem>• Documentación oficial de Mistral</ListItem>
                <ListItem>• Consultas específicas a Claude sobre las capacidades de entrenamiento</ListItem>
                <ListItem>• Análisis detallado mediante Perplexity (<a href="https://www.perplexity.ai/search/se-pueden-realizar-entrenamien-zA4A18n3TrSyH_Rt8V9nwg#0" target="_blank" rel="noopener noreferrer">Ver consulta</a>)</ListItem>
              </List>
            </Box>

            <Typography variant="subtitle1" color="error" sx={{ mt: 2 }}>
              Nota Importante: Estas limitaciones son actuales y podrían cambiar en futuras actualizaciones de la plataforma Mistral.
            </Typography>
          </Box>

          {/* Sección de Rutas de Consumo */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <ApiIcon color="primary" />
              <Typography variant="h6">Rutas de Consumo API</Typography>
            </Stack>

            <Typography paragraph>
              Se han generado rutas para las consultas de base de datos que obtienen información de consumo 
              de tokens y registro de peticiones. Las API implementadas se organizan en tres categorías principales:
            </Typography>

            <Box sx={{ 
              bgcolor: '#f0f9ff', 
              p: 2,
              borderRadius: 2,
              my: 2
            }}>
              <List>
                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    1. Estadísticas
                  </Typography>
                  <List sx={{ ml: 2 }}>
                    <ListItem>
                      <Typography>• <code>GET /estadisticas/exitosos</code> - Obtener Libros Exitosos</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /estadisticas/fallidos</code> - Obtener Libros Fallidos</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /estadisticas/resumen</code> - Obtener Resumen Estadísticas</Typography>
                    </ListItem>
                  </List>
                </ListItem>

                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    2. Métricas
                  </Typography>
                  <List sx={{ ml: 2 }}>
                    <ListItem>
                      <Typography>• <code>GET /metricas/costo_total</code> - Obtener Costo Total</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /metricas/costo_total_periodo</code> - Obtener Costo Total Periodo</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /metricas/costo_total_modelo</code> - Obtener Costo Total Modelo</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /metricas/costo_total_libro</code> - Obtener Costo Total Libro</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /metricas/tiempo_total</code> y variantes - Obtener métricas de tiempo</Typography>
                    </ListItem>
                  </List>
                </ListItem>

                <ListItem sx={{ flexDirection: 'column', alignItems: 'flex-start', mt: 2 }}>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    3. Páginas
                  </Typography>
                  <List sx={{ ml: 2 }}>
                    <ListItem>
                      <Typography>• <code>GET /paginas/por_libro/:id_libro</code> - Obtener Ids Páginas Por Libro</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /paginas/:id_pagina/ocr</code> - Obtener OCR De Página</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /paginas/:id_pagina/tipo</code> - Obtener Tipo Página</Typography>
                    </ListItem>
                    <ListItem>
                      <Typography>• <code>GET /paginas/estadisticas/*</code> - Obtener estadísticas de páginas</Typography>
                    </ListItem>
                  </List>
                </ListItem>
              </List>
            </Box>
            
            <Typography paragraph>
              Estas rutas permiten un seguimiento detallado del consumo de recursos, facilitando
              la monitorización de costos y permitiendo análisis de eficiencia en el procesamiento
              de documentos para el proyecto BARPE.
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte20MAR25;
