import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Button, Modal, IconButton, Grid } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';
import CloseIcon from '@mui/icons-material/Close';
import StorageIcon from '@mui/icons-material/Storage';
import ApiIcon from '@mui/icons-material/Api';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte04SEP25 = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openProcesamientoModal, setOpenProcesamientoModal] = useState(false);

  // Datos del procesamiento
  const datosProcesamiento = {
    librosNuevos: 50,
    descripcionesGeneradas: 1250,
    almacenamientoBD: 100
  };

  // Estilos para los modales
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: 900,
    maxHeight: '85vh',
    bgcolor: darkMode === 1 ? '#1a1a1a' : 'background.paper',
    color: darkMode === 1 ? 'white' : 'inherit',
    borderRadius: 2,
    boxShadow: 24,
    p: 0,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  };

  const modalContentStyle = {
    p: 3,
    overflowY: 'auto'
  };

  const modalHeaderStyle = {
    p: 2,
    background: 'linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%)',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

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
        Implementación de Clasificación Automática - 4 Septiembre 2025
      </Typography>

      {/* Sección 1: Implementación del Subproceso de Clasificación */}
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
            ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
            : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ApiIcon />
            <Typography variant="h6">Implementación del Subproceso de Clasificación</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Implementación exitosa** del subproceso de clasificación de descripciones durante la semana del 25 al 29 de agosto, 
            integrando los requests necesarios para la comunicación con la API y la red neuronal.
          </Typography>


          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#0f3460' : '#f0f7ff', 
            borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #4070F4',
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
              Proceso de Implementación
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **Pruebas locales** realizadas en la máquina de Cristhian para validar funcionalidad<br/>
              • **Integración de requests** para comunicación con la API de clasificación<br/>
              • **Actualización del repositorio** con el código implementado<br/>
              • **Despliegue en servidor** para producción y uso en línea<br/>
              • **Validación exitosa** del subproceso de clasificación automática
            </Typography>
          </Box>

        </Box>
      </Paper>

      {/* Sección 2: Procesamiento de Libros Nuevos */}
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
            ? 'linear-gradient(90deg, #0f766e 0%, #0d9488 100%)'
            : 'linear-gradient(90deg, #0d9488 0%, #14b8a6 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <StorageIcon />
            <Typography variant="h6">Procesamiento de Libros Nuevos</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            **Procesamiento exitoso** de 50 libros nuevos cuyo contenido ya se encuentra almacenado en la base de datos, 
            utilizando el nuevo sistema de clasificación automática implementado.
          </Typography>


          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#134e4a' : '#f0fdfa', 
            borderLeft: darkMode === 1 ? '4px solid #2dd4bf' : '4px solid #14b8a6',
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
              Resultados del Procesamiento
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • **50 libros nuevos** procesados exitosamente con el sistema automatizado<br/>
              • **1,250 descripciones generadas** y clasificadas automáticamente<br/>
              • **100% de almacenamiento** en la base de datos completado<br/>
              • **Sistema robusto** funcionando en producción
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<ImageIcon />}
              onClick={() => setOpenProcesamientoModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#0f766e' : '#0d9488',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#115e59' : '#0f766e' 
                }
              }}
            >
              Ver imagen del proceso
            </Button>
          </Box>
        </Box>
      </Paper>


      {/* Modal de Procesamiento con Imagen */}
      <Modal
        open={openProcesamientoModal}
        onClose={() => setOpenProcesamientoModal(false)}
        aria-labelledby="modal-procesamiento"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-procesamiento">
              Imagen del Proceso de Procesamiento
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenProcesamientoModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Visualización del Proceso
            </Typography>
            
            <Typography 
              variant="body2" 
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'text.secondary', mb: 3 }}
            >
              Aquí se mostrará la imagen del proceso de procesamiento de los 50 libros nuevos:
            </Typography>
            
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              minHeight: 400,
              bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #404040' : '1px solid #e2e8f0',
              overflow: 'hidden'
            }}>
              <img 
                src="/images/examples/capture.jpg" 
                alt="Proceso de procesamiento de libros"
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  borderRadius: '8px'
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <Stack 
                alignItems="center" 
                spacing={2}
                sx={{ 
                  display: 'none',
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <ImageIcon sx={{ fontSize: 64, color: darkMode === 1 ? '#666' : '#999' }} />
                <Typography 
                  variant="body1" 
                  sx={{ color: darkMode === 1 ? '#999' : '#666' }}
                >
                  Error al cargar la imagen
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#666' : '#999' }}
                >
                  Verificar la ruta: /images/examples/capture.jpg
                </Typography>
              </Stack>
            </Box>
            
            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#134e4a' : '#f0fdfa', 
              borderLeft: darkMode === 1 ? '4px solid #2dd4bf' : '4px solid #14b8a6',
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
                Resumen del Procesamiento
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • **50 libros nuevos** procesados con éxito<br/>
                • **1,250 descripciones** generadas y clasificadas<br/>
                • **100% almacenamiento** en base de datos completado<br/>
                • **Sistema automatizado** funcionando correctamente<br/>
                • **Base sólida** para futuros procesamientos
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte04SEP25;
