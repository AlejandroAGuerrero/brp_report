import React, { useContext } from 'react';
import { Box, Typography, Paper, Stack, List, ListItem, ListItemText } from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import CodeIcon from '@mui/icons-material/Code';
import DatabaseIcon from '@mui/icons-material/Storage';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte23ENE25 = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Reporte Ejecutivo - 23/ENE/25
      </Typography>

      {/* Sección de Respaldo del Sistema */}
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
            <StorageIcon />
            <Typography variant="h6">Respaldo del Sistema</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se realizó un respaldo completo de todos los archivos alojados en el servidor de BARPE, 
            con un volumen total de <strong>626 GB</strong>. El proceso se inició aproximadamente a las 
            <strong> 23:00 horas</strong>, siguiendo una secuencia ordenada de respaldo.
          </Typography>

          <Box sx={{ 
            bgcolor: '#f0f9ff', 
            borderLeft: '4px solid #3b82f6',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Secuencia de respaldo:
            </Typography>
            <List>
              <ListItem>1. Códigos y libros de Barpe</ListItem>
              <ListItem>2. Códigos de implementación de OpenAI</ListItem>
              <ListItem>3. Códigos de pruebas</ListItem>
              <ListItem>4. Respaldo del sistema Solr</ListItem>
            </List>
          </Box>

          <Box sx={{ 
            bgcolor: '#f3f4f6',
            p: 2,
            borderRadius: 2,
            my: 2
          }}>
            <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
              Archivos Respaldados:
            </Typography>
            <List dense>
              {[
                'barpebkup/correos_sintesis',
                'barpebkup/backup_configs',
                'barpebkup/solr_backup',
                'barpebkup/libros_barpe',
                'barpebkup/ocr_barpe',
                'barpebkup/glacier-test',
                'barpebkup/barpe',
                'barpebkup/index',
                'barpebkup/info',
                'barpebkup/sim',
                'barpebkup/barpe_ai',
                'barpebkup/prueba_tiempo'
              ].map((item, index) => (
                <ListItem key={index}>
                  <ListItemText primary={item} sx={{ fontFamily: 'monospace' }}/>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Modificación de Código */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 800, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CodeIcon />
            <Typography variant="h6">Modificación de Código</Typography>
          </Stack>
        </Box>
        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se llevó a cabo una revisión y modificación del código, ya que en algunos casos OpenAI dejaba de procesar los textos utilizando el modelo entrenado. Este problema representaba un obstáculo para garantizar la completitud del procesamiento de los datos.
          </Typography>
          <Typography paragraph>
            Este ajuste es crucial porque necesitamos asegurar que el 100% de los textos sean procesados correctamente. Una vez implementados los cambios, los textos se obtienen de manera precisa y completa, mejorando la fiabilidad del sistema.
          </Typography>
          <Box sx={{ bgcolor: '#f0f9ff', borderLeft: '4px solid #3b82f6', p: 2, borderRadius: '0 8px 8px 0', my: 2 }}>
            <Typography variant="subtitle1" fontWeight="medium">
              Beneficio: Garantizar la calidad e integridad de los datos procesados permite una mejor experiencia en los flujos de trabajo posteriores, como la indexación, análisis y recuperación de información.
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Base de Datos */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 800, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <DatabaseIcon />
            <Typography variant="h6">Modificación de Base de Datos</Typography>
          </Stack>
        </Box>
        <Box sx={{ p: 3 }}>
          {/* Contenido similar al anterior... */}
        </Box>
      </Paper>

      {/* Continuar con las demás secciones siguiendo el mismo patrón... */}
      {/* Puedo proporcionarte el resto del código si lo necesitas */}

    </Box>
  );
};

export default Reporte23ENE25;
