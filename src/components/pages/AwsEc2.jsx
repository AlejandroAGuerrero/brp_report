import React, { useContext }  from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import CloudIcon from '@mui/icons-material/Cloud';
import SecurityIcon from '@mui/icons-material/Security';
import MemoryIcon from '@mui/icons-material/Memory';
import BuildIcon from '@mui/icons-material/Build';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const AwsEc2 = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Despliegue en la Nube con AWS EC2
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
            <CloudIcon />
            <Typography variant="h6">¿Qué es AWS EC2?</Typography>
          </Stack>
        </Box>

        {/* Descripción de EC2 */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CloudIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography>
                Amazon EC2 (Elastic Compute Cloud) es un servicio de AWS que proporciona capacidad computacional en la nube. Es como tener una computadora virtual que puedes configurar y usar para ejecutar tus aplicaciones.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Pasos para Crear una Instancia */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <BuildIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Pasos para Crear una Instancia EC2</Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>1. Iniciar Sesión:</strong> Accede a la consola de AWS
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>2. Seleccionar AMI:</strong> Elige el sistema operativo (Ubuntu, Amazon Linux, etc.)
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>3. Tipo de Instancia:</strong> Selecciona los recursos (CPU, RAM)
                </Typography>
                <Typography variant="body1">
                  <strong>4. Configurar Seguridad:</strong> Define reglas de firewall y acceso
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Consideraciones de Seguridad */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SecurityIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Consideraciones de Seguridad</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Usar grupos de seguridad para controlar el tráfico
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Mantener las claves SSH seguras
              </Typography>
              <Typography variant="body1">
                • Actualizar regularmente el sistema operativo
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Recursos y Costos */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <MemoryIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Recursos y Costos</Typography>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0' 
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  💡 Capa gratuita disponible para nuevas cuentas
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  💰 Costos basados en el uso por hora
                </Typography>
                <Typography variant="body2">
                  ⚡ Opciones de instancias bajo demanda y reservadas
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default AwsEc2; 