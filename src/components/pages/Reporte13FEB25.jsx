import React, { useContext } from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import DeveloperModeIcon from '@mui/icons-material/DeveloperMode';
import SettingsSystemDaydreamIcon from '@mui/icons-material/SettingsSystemDaydream';
import CodeIcon from '@mui/icons-material/Code';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte13FEB25 = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Desarrollo de API Procesadora
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Pregunta Principal */}
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <HelpOutlineIcon />
            <Typography variant="h6">¿En qué consiste?</Typography>
          </Stack>
        </Box>

        {/* Introducción */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <DeveloperModeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Razón de Desarrollo</Typography>
              <Typography>
                La principal razón del desarrollo es permitir que el script de Python, en lugar de ejecutarse 
                localmente mediante línea de comandos, esté disponible como un servicio web accesible a través 
                de solicitudes HTTP.
              </Typography>
              <Typography sx={{ mt: 2 }}>
                Esto facilita que otras aplicaciones o servicios interactúen con el código sin necesidad de 
                ejecutarlo manualmente. Por ejemplo, BARPE únicamente necesitaría realizar una solicitud POST 
                a la API para ejecutar el proceso del script.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Desarrollo */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SettingsSystemDaydreamIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Desarrollo</Typography>
              <Typography>
                Se mantuvieron todos los subprocesos del código actual: conversión, división, almacenamiento 
                en la base de datos y los servicios de OpenAI. Sin embargo, se implementaron cambios para 
                mejorar el control de información:
              </Typography>
              <Box component="ul" sx={{ pl: 2 }}>
                <Typography component="li">
                  <strong>Actualización de estados:</strong> Implementación de cambios de estado de procesamiento 
                  tanto para páginas como para libros.
                </Typography>
                <Typography component="li">
                  <strong>Portada:</strong> Se agregó el campo digest a la tabla Libros, que se adjunta desde 
                  BARPE junto con los metadatos. La API convierte la primera página a PNG y la almacena en 
                  uploads, renombrándola con el digest.
                </Typography>
                <Typography component="li">
                  <strong>Sistema de reintentos:</strong> Implementación de un sistema de retries para los 
                  servicios de OpenAI con un máximo de 10 intentos en caso de pérdida de conexión.
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Estructura JSON */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CodeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Estructura de Datos</Typography>
              <Typography variant="subtitle1" gutterBottom>Entrada:</Typography>
              <Box component="pre" sx={{ 
                bgcolor: '#f5f5f5', 
                p: 2, 
                borderRadius: 1,
                overflow: 'auto'
              }}>
                {`{
    "id_externo": "",
    "titulo": "",
    "autor": "",
    "categoria": "",
    "ruta_pdf": "",
    "digest": "",
    "editionyear": "",
    "monthedition": ""
}`}
              </Box>
              <Typography variant="subtitle1" sx={{ mt: 2 }} gutterBottom>Salida:</Typography>
              <Box component="pre" sx={{ 
                bgcolor: '#f5f5f5', 
                p: 2, 
                borderRadius: 1,
                overflow: 'auto'
              }}>
                {`{
    "status": "success",
    "id_libro": "",
    "ruta_portada": "",
    "mensaje": "ok"
}`}
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte13FEB25;
