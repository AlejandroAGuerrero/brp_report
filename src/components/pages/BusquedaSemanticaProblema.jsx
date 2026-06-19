/*
  - Necesidad de búsqueda contextual
  - Limitaciones de búsquedas tradicionales
*/

import React, { useState, useContext } from 'react';
import { Typography, Box, Paper, Stack, Button, Divider, Modal, Grid, Card, CardContent, Chip } from '@mui/material';
import DataObjectIcon from '@mui/icons-material/DataObject';
import SettingsEthernetIcon from '@mui/icons-material/SettingsEthernet';
import StorageIcon from '@mui/icons-material/Storage';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloseIcon from '@mui/icons-material/Close';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const BusquedaSemanticaProblema = () => {
  const [openModal, setOpenModal] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Objetivo de la Búsqueda Semántica
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Sección Principal */}
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SearchIcon />
            <Typography variant="h6">Transformando la Biblioteca Digital con Búsqueda Semántica</Typography>
          </Stack>
        </Box>

        {/* Objetivo Principal */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SettingsEthernetIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Qué queremos lograr?</Typography>
              <Typography>
                Nuestro objetivo es implementar un sistema avanzado de búsqueda semántica que permita a los usuarios 
                encontrar información relevante de manera intuitiva y precisa, superando las limitaciones 
                de los sistemas de búsqueda tradicionales basados en coincidencias exactas de palabras.
              </Typography>
              <Typography sx={{ mt: 2 }}>
                Buscamos convertir nuestras transcripciones y descripciones en representaciones vectoriales 
                (embeddings) que capturen el significado semántico del contenido, permitiendo búsquedas 
                basadas en el contexto y la intención del usuario.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* ¿Qué son los Embeddings? */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <DataObjectIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Qué son los Embeddings?</Typography>
              <Typography paragraph>
                Los embeddings son representaciones numéricas (vectores) de textos que capturan su significado semántico. 
                A diferencia de las palabras clave tradicionales, los embeddings permiten que el sistema comprenda 
                el contexto y las relaciones entre conceptos.
              </Typography>
              <Typography paragraph>
                Características principales:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Capturan el significado y contexto, no solo palabras específicas<br/>
                • Permiten identificar similitudes semánticas entre textos diferentes<br/>
                • Facilitan búsquedas por conceptos, incluso cuando se utilizan términos distintos<br/>
                • Posibilitan la comprensión de intenciones y relaciones implícitas
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Almacenamiento Vectorial */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <StorageIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Almacenamiento Vectorial</Typography>
              <Typography paragraph>
                Una vez generados los embeddings, necesitamos almacenarlos eficientemente en bases de datos 
                vectoriales especializadas que permitan:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Búsquedas por similitud semántica en tiempo real<br/>
                • Escalabilidad para manejar grandes volúmenes de datos<br/>
                • Consultas optimizadas basadas en la proximidad vectorial<br/>
                • Integración con metadatos para filtrado avanzado
              </Typography>
              <Typography sx={{ mt: 2 }}>
                Este enfoque revoluciona la forma en que los usuarios interactúan con nuestra biblioteca digital, 
                ofreciendo resultados relevantes incluso cuando las palabras de búsqueda no coinciden exactamente 
                con el contenido, pero sí con su significado o intención.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Ventajas */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SearchIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Ventajas de la Búsqueda Semántica</Typography>
              <Typography paragraph>
                Implementar este sistema nos permitirá:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Mejorar significativamente la precisión de los resultados de búsqueda<br/>
                • Reducir el tiempo que los usuarios dedican a encontrar información relevante<br/>
                • Descubrir conexiones entre textos que los sistemas tradicionales no detectarían<br/>
                • Ofrecer una experiencia de usuario más natural e intuitiva<br/>
                • Superar las limitaciones del OCR mediante la comprensión del contexto
              </Typography>
            </Box>
          </Stack>
        </Box>
        
        {/* Ejemplo visual simplificado */}
        <Box sx={{ p: 3, bgcolor: '#e3f2fd' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <VisibilityIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Cómo funciona en la práctica?</Typography>
              <Button 
                variant="contained" 
                color="primary" 
                onClick={handleOpenModal}
                sx={{ mb: 2 }}
              >
                Ver Ejemplo
              </Button>
            </Box>
          </Stack>
        </Box>
      </Paper>
      
      {/* Modal simplificado - más compacto y con scroll */}
      <Modal
        open={openModal}
        onClose={handleCloseModal}
        aria-labelledby="modal-busqueda-semantica"
      >
        <Box sx={{ 
          position: 'absolute', 
          top: '50%', 
          left: '50%', 
          transform: 'translate(-50%, -50%)', 
          width: 'auto', 
          maxWidth: 500,
          bgcolor: 'background.paper',
          boxShadow: 24,
          borderRadius: 2,
          p: 2,
          maxHeight: '80vh',
          overflow: 'auto'
        }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="h6" id="modal-busqueda-semantica" fontSize={16}>
              Búsqueda: "Águilas del América"
            </Typography>
            <Button 
              variant="text" 
              color="primary" 
              onClick={handleCloseModal} 
              startIcon={<CloseIcon />}
              size="small"
            >
              Cerrar
            </Button>
          </Stack>
          
          <Divider sx={{ mb: 2 }} />
          
          {/* Consulta */}
          <Card sx={{ 
            bgcolor: '#4070F4', 
            color: 'white', 
            mb: 2, 
            borderRadius: 2
          }}>
            <CardContent sx={{ py: 1.5, px: 2 }}>
              <Grid container alignItems="center">
                <Grid item xs={3}>
                  <Chip 
                    label="CONSULTA" 
                    size="small"
                    sx={{ 
                      bgcolor: 'rgba(255,255,255,0.2)', 
                      color: 'white', 
                      fontWeight: 'bold',
                      height: 24,
                      fontSize: 11
                    }} 
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle1" align="center" fontSize={14}>
                    Águilas del América
                  </Typography>
                </Grid>
                <Grid item xs={3}>
                  <Typography variant="body2" align="right">
                    Valor: 8
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
            <ArrowDownwardIcon color="primary" fontSize="small" />
          </Box>
          
          {/* Resultados ordenados - más compactos */}
          <Box>
            {/* Resultado 1 */}
            <Card sx={{ 
              mb: 1, 
              borderRadius: 2, 
              borderLeft: '5px solid #5c8af6'
            }}>
              <CardContent sx={{ py: 1, px: 2 }}>
                <Grid container alignItems="center">
                  <Grid item xs={8}>
                    <Typography variant="body1" fontSize={14}>Club de fútbol América</Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="body2" align="right" fontWeight="bold">
                      Valor: 5
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            
            {/* Resultado 2 */}
            <Card sx={{ 
              mb: 1, 
              borderRadius: 2, 
              borderLeft: '5px solid #7ba0f7'
            }}>
              <CardContent sx={{ py: 1, px: 2 }}>
                <Grid container alignItems="center">
                  <Grid item xs={8}>
                    <Typography variant="body1" fontSize={14}>Águila calva o Americana</Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="body2" align="right" fontWeight="bold">
                      Valor: 4
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            
            {/* Resultado 3 */}
            <Card sx={{ 
              mb: 1, 
              borderRadius: 2, 
              borderLeft: '5px solid #9fb7f9'
            }}>
              <CardContent sx={{ py: 1, px: 2 }}>
                <Grid container alignItems="center">
                  <Grid item xs={8}>
                    <Typography variant="body1" fontSize={14}>Aves rapaces</Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="body2" align="right" fontWeight="bold">
                      Valor: 3
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            
            {/* Resultado 4 */}
            <Card sx={{ 
              mb: 1,
              borderRadius: 2, 
              borderLeft: '5px solid #d6e0fd',
              bgcolor: '#fafafa'
            }}>
              <CardContent sx={{ py: 1, px: 2 }}>
                <Grid container alignItems="center">
                  <Grid item xs={8}>
                    <Typography variant="body1" fontSize={14} color="text.secondary">
                      Aves que habitan en América
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="body2" align="right" fontWeight="bold" color="text.secondary">
                      Valor: -1
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Box>
          
          <Box sx={{ mt: 1, p: 1.5, bgcolor: '#f5f8ff', borderRadius: 1, border: '1px solid #e0e0ff' }}>
            <Typography variant="body2" fontSize={12}>
              El sistema ordena los resultados según su proximidad semántica a la consulta (valor 8), mostrando primero los conceptualmente más similares.
            </Typography>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default BusquedaSemanticaProblema;