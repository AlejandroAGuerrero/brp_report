import React, { useContext } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Stack, 
  Link,
  Card,
  CardContent,
  Alert,
  AlertTitle,
  Divider
} from '@mui/material';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const OcrCoreEntrenamiento = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Entrenamiento de Modelos IA para OCR
      </Typography>

      {/* Sección de Fine Tuning */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <PsychologyIcon />
            <Typography variant="h6">Fine Tunning de Modelos</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Alert 
            severity="info" 
            sx={{ 
              mb: 4, 
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              '& .MuiAlert-message': { width: '100%' }
            }}
          >
            <AlertTitle><strong>Necesidad de entrenamiento</strong></AlertTitle>
            <Typography variant="body2">
              En las pruebas iniciales, los modelos de OpenAI mostraban una eficacia limitada del <strong>75%</strong> para OCR.
              Para incrementar este porcentaje fue necesario implementar la función de <strong>fine-tuning</strong> (entrenamiento 
              específico), lo que permitió alcanzar niveles de precisión del <strong>90-95%</strong>.
            </Typography>
          </Alert>

          <Card sx={{ mb: 4, boxShadow: '0 4px 10px rgba(0,0,0,0.1)', bgcolor: '#f8f9fa' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ color: '#2c3e50', display: 'flex', alignItems: 'center' }}>
                <ArrowUpwardIcon sx={{ mr: 1, color: '#4caf50' }} />
                Mejora en la precisión mediante entrenamiento
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2, borderRadius: 2, mb: 2 }}>
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#ffebee', borderRadius: 2, width: '45%' }}>
                  <Typography variant="subtitle1" gutterBottom>Sin entrenamiento</Typography>
                  <Typography variant="h3" color="#f44336">75%</Typography>
                  <Typography variant="body2" color="text.secondary">Precisión inicial</Typography>
                </Box>
                <ArrowUpwardIcon sx={{ fontSize: 40, color: '#4070F4' }} />
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: '#e8f5e9', borderRadius: 2, width: '45%' }}>
                  <Typography variant="subtitle1" gutterBottom>Con entrenamiento</Typography>
                  <Typography variant="h3" color="#4caf50">90-95%</Typography>
                  <Typography variant="body2" color="text.secondary">Precisión mejorada</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
          
          <Typography paragraph>
            El proceso de fine-tuning consistió en tres aspectos fundamentales:
          </Typography>
          
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <Card sx={{ flex: '1 1 30%', minWidth: '250px', borderLeft: '4px solid #4070F4' }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Integridad</Typography>
                <Typography variant="body2">
                  Instrucciones para transcribir fielmente el texto original sin omitir o añadir contenido.
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ flex: '1 1 30%', minWidth: '250px', borderLeft: '4px solid #4070F4' }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Estructura</Typography>
                <Typography variant="body2">
                  Directrices sobre cómo mantener la disposición visual del texto, incluyendo párrafos y formatos.
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ flex: '1 1 30%', minWidth: '250px', borderLeft: '4px solid #4070F4' }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>Orden</Typography>
                <Typography variant="body2">
                  Orientación sobre la secuencia correcta de lectura, especialmente en documentos con elementos no lineales.
                </Typography>
              </CardContent>
            </Card>
          </Box>
          
          <Box sx={{ mb: 4, p: 3, border: '1px dashed #4070F4', borderRadius: 2, bgcolor: 'rgba(64, 112, 244, 0.05)' }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <CheckCircleIcon color="primary" />
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                Tabla de entrenamiento de ejemplo:
              </Typography>
            </Stack>
            <Link 
              href="https://docs.google.com/spreadsheets/d/1BrzZC5uzeI_DNnt-2bjfe-_SSSZu5OPMIPboLgHdCq0/edit?gid=0#gid=0" 
              target="_blank" 
              rel="noopener"
              sx={{ display: 'block', mt: 1, fontWeight: 'medium' }}
            >
              Ver documento de entrenamiento de OpenAI
            </Link>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Esta tabla contiene ejemplos de prompts e imágenes que se utilizaron para entrenar al modelo, 
              con pares de imagen-texto ideales que sirvieron como objetivo para el aprendizaje.
            </Typography>
          </Box>

          <Divider sx={{ my: 3 }} />
          
          <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold' }}>
            Resultados y mejores prácticas identificadas:
          </Typography>
          
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 2, mb: 3 }}>
            <Card sx={{ bgcolor: '#e8f5e9' }}>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                  Ejemplos representativos
                </Typography>
                <Typography variant="body2">
                  Seleccionar páginas con diversos desafíos: columnas múltiples, tablas, notas al pie, imágenes intercaladas.
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ bgcolor: '#e8f5e9' }}>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                  Pares imagen-texto ideales
                </Typography>
                <Typography variant="body2">
                  Generar transcripciones perfectas manualmente para cada imagen seleccionada como objetivo.
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ bgcolor: '#e8f5e9' }}>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                  Prompts específicos
                </Typography>
                <Typography variant="body2">
                  Diseñar instrucciones detalladas que guíen al modelo sobre diferentes aspectos de la transcripción.
                </Typography>
              </CardContent>
            </Card>
            <Card sx={{ bgcolor: '#e8f5e9' }}>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                  Iteración continua
                </Typography>
                <Typography variant="body2">
                  Realizar múltiples ciclos de entrenamiento, evaluación y ajuste de prompts y ejemplos.
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Paper>

      {/* Sección de Conclusiones */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto' }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CheckCircleIcon />
            <Typography variant="h6">Conclusiones</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Debido al tamaño del proyecto y gran rango de error en sus tareas de transcripción e identificación, la posibilidad de entrenamiento visual acompañado de imágenes ayudó bastante en aumentar su porcentaje de eficiencia.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default OcrCoreEntrenamiento; 