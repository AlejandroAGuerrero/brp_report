import React, { useContext } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Stack, 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  List,
  ListItem,
  ListItemText,
  TableContainer
} from '@mui/material';
import CompareIcon from '@mui/icons-material/Compare';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Report30ENE25 = () => {
  const { darkMode } = useContext(ThemeContext);
  const comparisonData = [
    { page: 1, openai: [9.8, 9.9, 10], gemini: [10, 10, 10], deepseek: [10, 10, 10] },
    { page: 2, openai: [9.5, 10, 10], gemini: [10, 10, 10], deepseek: [10, 10, 10] },
    { page: 3, openai: [9, 10, 10], gemini: [9.8, 10, 10], deepseek: [10, 10, 10] },
    { page: 4, openai: [8.5, 10, 10], gemini: [10, 10, 10], deepseek: [10, 10, 10] },
    { page: 5, openai: [5, 10, 10], gemini: [10, 10, 10], deepseek: [9.8, 10, 10] },
    { page: 6, openai: [9, 5, 10], gemini: [10, 10, 7], deepseek: [9.9, 10, 10] },
    { page: 7, openai: [10, 5, 10], gemini: [7, 10, 7], deepseek: [10, 10, 10] },
    { page: 8, openai: [5, 10, 5], gemini: [10, 10, 10], deepseek: [10, 10, 7] },
    { page: 9, openai: [9.5, 10, 10], gemini: [10, 10, 10], deepseek: [10, 10, 10] },
    { page: 10, openai: [9.5, 10, 7], gemini: [10, 10, 7], deepseek: [9, 10, 8] }
  ];

  const calculateAverages = () => {
    const totals = { openai: [0, 0, 0], gemini: [0, 0, 0], deepseek: [0, 0, 0] };
    comparisonData.forEach(row => {
      ['openai', 'gemini', 'deepseek'].forEach((model, i) => {
        row[model].forEach((val, j) => totals[model][j] += val);
      });
    });
    
    return {
      openai: totals.openai.map(sum => (sum / comparisonData.length).toFixed(2)),
      gemini: totals.gemini.map(sum => (sum / comparisonData.length).toFixed(2)),
      deepseek: totals.deepseek.map(sum => (sum / comparisonData.length).toFixed(2))
    };
  };

  const averages = calculateAverages();

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Reporte Ejecutivo: IAs y Entrenamientos
      </Typography>

      {/* Sección de Comparativas */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CompareIcon />
            <Typography variant="h6">Comparativas de IAs y DeepSeek</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se generó un script que replica la funcionalidad de nuestros servicios de OpenAI en BARPE, pero utilizando la API de Gemini. Este código utiliza el modelo "gemini-1.5-flash", que es gratuito pero tiene las siguientes limitaciones:
          </Typography>

          <List>
            <ListItem>
              <ListItemText primary="15 solicitudes por minuto (RPM)" />
            </ListItem>
            <ListItem>
              <ListItemText primary="1 millón de tokens por minuto" />
            </ListItem>
            <ListItem>
              <ListItemText primary="1500 solicitudes por día" />
            </ListItem>
          </List>

          <Box sx={{ mt: 4, bgcolor: '#f5f7fa', p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>Criterios de Evaluación:</Typography>
            <List>
              <ListItem>
                <ListItemText 
                  primary="Integridad (Int)" 
                  secondary="Evalúa qué tan fiel es el contenido transcrito respecto al texto original, considerando precisión en palabras, números y signos."
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Estructura (Est)" 
                  secondary="Mide si el texto se transcribió en el formato deseado, manteniendo la organización y disposición requerida."
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Orden (Ord)" 
                  secondary="Evalúa si se respetó la secuencia correcta del texto original en la transcripción final."
                />
              </ListItem>
            </List>
          </Box>

          {/* Tabla de comparación */}
          <TableContainer component={Paper} sx={{ mt: 4 }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Página</TableCell>
                  <TableCell colSpan={3} align="center">OpenAI</TableCell>
                  <TableCell colSpan={3} align="center">Gemini</TableCell>
                  <TableCell colSpan={3} align="center">DeepSeek</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell></TableCell>
                  <TableCell align="center">Int</TableCell>
                  <TableCell align="center">Est</TableCell>
                  <TableCell align="center">Ord</TableCell>
                  <TableCell align="center">Int</TableCell>
                  <TableCell align="center">Est</TableCell>
                  <TableCell align="center">Ord</TableCell>
                  <TableCell align="center">Int</TableCell>
                  <TableCell align="center">Est</TableCell>
                  <TableCell align="center">Ord</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {comparisonData.map((row) => (
                  <TableRow key={row.page}>
                    <TableCell>{row.page}</TableCell>
                    {row.openai.map((value, index) => (
                      <TableCell key={`openai-${index}`} align="center">{value}</TableCell>
                    ))}
                    {row.gemini.map((value, index) => (
                      <TableCell key={`gemini-${index}`} align="center">{value}</TableCell>
                    ))}
                    {row.deepseek.map((value, index) => (
                      <TableCell key={`deepseek-${index}`} align="center">{value}</TableCell>
                    ))}
                  </TableRow>
                ))}
                <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                  <TableCell>Promedio</TableCell>
                  {averages.openai.map((value, index) => (
                    <TableCell key={`avg-openai-${index}`} align="center">{value}</TableCell>
                  ))}
                  {averages.gemini.map((value, index) => (
                    <TableCell key={`avg-gemini-${index}`} align="center">{value}</TableCell>
                  ))}
                  {averages.deepseek.map((value, index) => (
                    <TableCell key={`avg-deepseek-${index}`} align="center">{value}</TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          {/* Resumen de resultados */}
          <Box sx={{ mt: 4, bgcolor: '#f5f7fa', p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>Resumen de Resultados:</Typography>
            <List>
              <ListItem>
                <ListItemText 
                  primary="DeepSeek" 
                  secondary="Obtuvo el mejor rendimiento general con 97.9%, destacando especialmente en integridad (9.87) y estructura (10)."
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Gemini" 
                  secondary="Segundo mejor rendimiento con 95.9%, con excelente estructura (10) y muy buena integridad (9.68)."
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="OpenAI" 
                  secondary="Rendimiento de 88.9%, con buenos resultados en orden (9.2) pero más variable en integridad (8.48)."
                />
              </ListItem>
            </List>
          </Box>
        </Box>
      </Paper>

      {/* Continuar con las demás secciones... */}
    </Box>
  );
};

export default Report30ENE25;
