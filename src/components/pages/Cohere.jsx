import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import CodeIcon from '@mui/icons-material/Code';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';

const Cohere = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Cohere
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Empresa */}
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <BusinessIcon />
            <Box>
              <Typography variant="h6">Cohere: Potenciando Nuestra Búsqueda Semántica</Typography>
            </Box>
          </Stack>
        </Box>

        {/* API y Servicios */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CodeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>API y Servicios</Typography>
              <Typography>
                Cohere proporciona una API robusta y fácil de usar para la generación de embeddings,
                que nos permite transformar texto en vectores numéricos de alta calidad.
              </Typography>
              <Box component="ul" sx={{ pl: 2, mt: 2 }}>
                <Typography component="li">API REST simple y bien documentada: Interfaz intuitiva con ejemplos detallados y guías paso a paso para una rápida implementación.</Typography>
                <Typography component="li">Soporte para múltiples modelos de embeddings: Flexibilidad para elegir entre diferentes modelos según tus necesidades específicas de rendimiento y precisión.</Typography>
                <Typography component="li">Procesamiento por lotes eficiente: Capacidad de procesar grandes cantidades de texto simultáneamente, optimizando el rendimiento y reduciendo costos.</Typography>
                <Typography component="li">SDKs disponibles para varios lenguajes: Bibliotecas oficiales para Python, JavaScript, Java y otros lenguajes populares, facilitando la integración.</Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Rendimiento */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SpeedIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Rendimiento y Capacidades</Typography>
              <Typography>
                Los modelos de Cohere ofrecen un excelente equilibrio entre rendimiento y precisión, destacando en múltiples aspectos:
              </Typography>
              <Box component="ul" sx={{ pl: 2, mt: 2 }}>
                <Typography component="li">Vectores de 384 dimensiones: Optimizados para proporcionar una representación compacta pero efectiva del texto, reduciendo los requisitos de almacenamiento sin comprometer la calidad.</Typography>
                <Typography component="li">Procesamiento rápido: Arquitectura altamente optimizada que permite procesar miles de textos por segundo, ideal para aplicaciones en tiempo real.</Typography>
                <Typography component="li">Soporte multilingüe robusto: Capacidad de generar embeddings precisos en más de 100 idiomas, permitiendo búsquedas semánticas multilingües.</Typography>
                <Typography component="li">Alta precisión en búsquedas: Algoritmos avanzados que capturan sutilezas semánticas y contextuales, mejorando significativamente la relevancia de los resultados.</Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Seguridad y Escalabilidad */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SecurityIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Seguridad y Escalabilidad</Typography>
              <Typography>
                La plataforma de Cohere está diseñada para aplicaciones empresariales, ofreciendo características avanzadas de seguridad y escalabilidad:
              </Typography>
              <Box component="ul" sx={{ pl: 2 }}>
                <Typography component="li">Autenticación segura: Sistema robusto de API keys con rotación programada y políticas de acceso granular para mayor seguridad.</Typography>
                <Typography component="li">Escalabilidad automática: Infraestructura que se adapta dinámicamente al volumen de solicitudes, garantizando un rendimiento óptimo incluso en picos de demanda.</Typography>
                <Typography component="li">Alta disponibilidad: Arquitectura distribuida con redundancia geográfica y balanceo de carga automático para garantizar un servicio ininterrumpido.</Typography>
                <Typography component="li">Cumplimiento normativo: Adherencia a estándares de seguridad internacionales, incluyendo GDPR, SOC 2 y cifrado de datos en tránsito y en reposo.</Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Cohere; 