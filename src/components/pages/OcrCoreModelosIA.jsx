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
  TableContainer,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Alert,
  AlertTitle
} from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import CompareIcon from '@mui/icons-material/Compare';
import WarningIcon from '@mui/icons-material/Warning';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const OcrCoreModelosIA = () => {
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

  const modelsData = [
    {
      provider: "OpenAI",
      models: [
        { name: "GPT-3.5", effectiveness: { min: 53, max: 65 }, notes: "Limitada precisión en documentos complejos" },
        { name: "GPT-3.5 Mini", effectiveness: { min: 53, max: 65 }, notes: "Similar al GPT-3.5 estándar" },
        { name: "GPT-4o Mini", effectiveness: { min: 63, max: 63 }, notes: "Mejora moderada respecto a 3.5" },
        { name: "GPT-4o", effectiveness: { min: 70, max: 74 }, notes: "Mejor rendimiento de OpenAI, pero insuficiente" }
      ],
      color: "#74aa9c"
    },
    {
      provider: "DeepSeek",
      models: [
        { name: "DeepSeek V3", effectiveness: { min: 97, max: 97 }, notes: "Alta precisión, pero no se logró implementar API", warning: true }
      ],
      color: "#5045e4"
    },
    {
      provider: "Gemini",
      models: [
        { name: "Flash 1.5", effectiveness: { min: 95, max: 98 }, notes: "Excelente reconocimiento de texto y estructura" },
        { name: "Flash 2.0", effectiveness: { min: 95, max: 98 }, notes: "Alta efectividad, pero formato con guiones problemático para búsquedas semánticas", warning: true }
      ],
      color: "#4285f4"
    }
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

  // Función para determinar el color basado en la efectividad
  const getEffectivenessColor = (value) => {
    if (value < 70) return "#f44336"; // Rojo
    if (value < 85) return "#ff9800"; // Naranja
    if (value < 95) return "#2196f3"; // Azul
    return "#4caf50"; // Verde
  };

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Modelos de IA para OCR
      </Typography>

      {/* Sección de Modelos de IA - Ahora más visual */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SmartToyIcon />
            <Typography variant="h6">Modelos de IA Evaluados</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Durante el proyecto se han probado diversos modelos de IA para el procesamiento OCR, buscando la máxima efectividad en la extracción de texto de documentos.
          </Typography>
          
          <Alert 
            severity="info" 
            icon={<InfoIcon />}
            sx={{ 
              mb: 4, 
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)', 
              '& .MuiAlert-message': { width: '100%' } 
            }}
          >
            <AlertTitle><strong>Nota sobre la evolución del proyecto</strong></AlertTitle>
            <Typography variant="body2">
              En las etapas iniciales del proyecto solamente se contemplaron modelos de OpenAI para las pruebas de OCR.
              <strong> Gemini no se había considerado inicialmente en el momento de arranque</strong>, y se incorporó posteriormente
              tras evaluar los primeros resultados. <strong>DeepSeek no formaba parte del análisis inicial debido a que su 
              lanzamiento no fue hasta 2025</strong>, siendo incluido en una fase avanzada donde demostró un rendimiento excepcional.
            </Typography>
          </Alert>
          
          {/* Tarjetas visuales para los modelos */}
          {modelsData.map((provider, idx) => (
            <Box key={idx} sx={{ mb: 4 }}>
              <Typography variant="h6" sx={{ mb: 2, color: provider.color, borderBottom: `2px solid ${provider.color}`, pb: 1, display: 'inline-block' }}>
                {provider.provider}
              </Typography>
              
              <Grid container spacing={2}>
                {provider.models.map((model, modelIdx) => (
                  <Grid item xs={12} sm={6} md={3} key={modelIdx}>
                    <Card 
                      sx={{ 
                        height: '100%', 
                        borderTop: `3px solid ${provider.color}`,
                        boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                      }}
                    >
                      <CardContent>
                        <Typography variant="h6" component="div" sx={{ mb: 1 }}>
                          {model.name}
                        </Typography>
                        
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Efectividad:
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Box sx={{ width: '100%', mr: 1 }}>
                              <LinearProgress 
                                variant="determinate" 
                                value={model.effectiveness.max} 
                                sx={{ 
                                  height: 10, 
                                  borderRadius: 5,
                                  backgroundColor: 'rgba(0,0,0,0.05)',
                                  '& .MuiLinearProgress-bar': {
                                    backgroundColor: getEffectivenessColor(model.effectiveness.max)
                                  }
                                }}
                              />
                            </Box>
                            <Typography variant="body2" color="text.secondary">
                              {model.effectiveness.min === model.effectiveness.max 
                                ? `${model.effectiveness.max}%` 
                                : `${model.effectiveness.min}-${model.effectiveness.max}%`}
                            </Typography>
                          </Box>
                        </Box>
                        
                        <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                          {model.warning ? <WarningIcon color="warning" fontSize="small" sx={{ mr: 0.5, mt: 0.3 }} /> : null}
                          {model.notes}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          ))}
          
        </Box>
      </Paper>

      {/* Sección de Comparativas */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CompareIcon />
            <Typography variant="h6">Comparativas Detalladas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Box sx={{ mb: 3, bgcolor: '#f5f7fa', p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>Criterios de Evaluación:</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', bgcolor: 'rgba(64, 112, 244, 0.05)' }}>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Integridad (Int)</Typography>
                    <Typography variant="body2">
                      Evalúa qué tan fiel es el contenido transcrito respecto al texto original, considerando precisión en palabras, números y signos.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', bgcolor: 'rgba(64, 112, 244, 0.05)' }}>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Estructura (Est)</Typography>
                    <Typography variant="body2">
                      Mide si el texto se transcribió en el formato deseado, manteniendo la organización y disposición requerida.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', bgcolor: 'rgba(64, 112, 244, 0.05)' }}>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Orden (Ord)</Typography>
                    <Typography variant="body2">
                      Evalúa si se respetó la secuencia correcta del texto original en la transcripción final.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>

          {/* Tabla de comparación */}
          <TableContainer component={Paper} sx={{ mt: 4, boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                  <TableCell>Página</TableCell>
                  <TableCell colSpan={3} align="center" sx={{ borderBottom: '2px solid #74aa9c' }}>OpenAI (GPT-4o)</TableCell>
                  <TableCell colSpan={3} align="center" sx={{ borderBottom: '2px solid #4285f4' }}>Gemini (Flash 1.5)</TableCell>
                  <TableCell colSpan={3} align="center" sx={{ borderBottom: '2px solid #5045e4' }}>DeepSeek (V3 sin API)</TableCell>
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
                      <TableCell 
                        key={`openai-${index}`} 
                        align="center"
                        sx={{ 
                          bgcolor: value < 7 ? 'rgba(244, 67, 54, 0.1)' : 
                                  value < 9 ? 'rgba(255, 152, 0, 0.1)' : 
                                  'rgba(76, 175, 80, 0.1)',
                          color: value < 7 ? '#d32f2f' : 
                                 value < 9 ? '#ed6c02' : 
                                 '#2e7d32'
                        }}
                      >
                        {value}
                      </TableCell>
                    ))}
                    {row.gemini.map((value, index) => (
                      <TableCell 
                        key={`gemini-${index}`} 
                        align="center"
                        sx={{ 
                          bgcolor: value < 7 ? 'rgba(244, 67, 54, 0.1)' : 
                                  value < 9 ? 'rgba(255, 152, 0, 0.1)' : 
                                  'rgba(76, 175, 80, 0.1)',
                          color: value < 7 ? '#d32f2f' : 
                                 value < 9 ? '#ed6c02' : 
                                 '#2e7d32'
                        }}
                      >
                        {value}
                      </TableCell>
                    ))}
                    {row.deepseek.map((value, index) => (
                      <TableCell 
                        key={`deepseek-${index}`} 
                        align="center"
                        sx={{ 
                          bgcolor: value < 7 ? 'rgba(244, 67, 54, 0.1)' : 
                                  value < 9 ? 'rgba(255, 152, 0, 0.1)' : 
                                  'rgba(76, 175, 80, 0.1)',
                          color: value < 7 ? '#d32f2f' : 
                                 value < 9 ? '#ed6c02' : 
                                 '#2e7d32'
                        }}
                      >
                        {value}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
                <TableRow sx={{ bgcolor: '#f5f7fa', fontWeight: 'bold' }}>
                  <TableCell><strong>Promedio</strong></TableCell>
                  {averages.openai.map((value, index) => (
                    <TableCell 
                      key={`avg-openai-${index}`} 
                      align="center"
                      sx={{ 
                        fontWeight: 'bold',
                        color: parseFloat(value) < 7 ? '#d32f2f' : 
                               parseFloat(value) < 9 ? '#ed6c02' : 
                               '#2e7d32'
                      }}
                    >
                      {value}
                    </TableCell>
                  ))}
                  {averages.gemini.map((value, index) => (
                    <TableCell 
                      key={`avg-gemini-${index}`} 
                      align="center"
                      sx={{ 
                        fontWeight: 'bold',
                        color: parseFloat(value) < 7 ? '#d32f2f' : 
                               parseFloat(value) < 9 ? '#ed6c02' : 
                               '#2e7d32'
                      }}
                    >
                      {value}
                    </TableCell>
                  ))}
                  {averages.deepseek.map((value, index) => (
                    <TableCell 
                      key={`avg-deepseek-${index}`} 
                      align="center"
                      sx={{ 
                        fontWeight: 'bold',
                        color: parseFloat(value) < 7 ? '#d32f2f' : 
                               parseFloat(value) < 9 ? '#ed6c02' : 
                               '#2e7d32'
                      }}
                    >
                      {value}
                    </TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          {/* Resumen de resultados */}
          <Box sx={{ mt: 4, bgcolor: '#f5f7fa', p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>Conclusiones:</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', borderLeft: '4px solid #5045e4' }}>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>DeepSeek V3</Typography>
                    <Typography variant="body2" paragraph>
                      Mejor rendimiento general (97.9%), destacando en integridad (9.87) y estructura (10).
                    </Typography>
                    <Typography variant="body2" color="error">
                      <ErrorIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                      Limitaciones en implementación de API.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', borderLeft: '4px solid #4285f4' }}>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Gemini Flash 1.5</Typography>
                    <Typography variant="body2" paragraph>
                      Excelente rendimiento (95.9%), con estructura perfecta (10) y alta integridad (9.68).
                    </Typography>
                    <Typography variant="body2" color="warning.main">
                      <WarningIcon fontSize="small" sx={{ verticalAlign: 'middle', mr: 0.5 }} />
                      Flash 2.0 presenta problemas con formato de guiones para búsquedas semánticas.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card sx={{ height: '100%', borderLeft: '4px solid #74aa9c' }}>
                  <CardContent>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>OpenAI GPT-4o</Typography>
                    <Typography variant="body2" paragraph>
                      Rendimiento inferior (88.9%), mejor en orden (9.2) pero variable en integridad (8.48).
                    </Typography>
                    <Typography variant="body2">
                      Mejora respecto a versiones anteriores (GPT-3.5) pero sigue siendo insuficiente.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default OcrCoreModelosIA; 