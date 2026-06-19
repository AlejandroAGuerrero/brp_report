import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import ScrollToTop from '../ScrollToTop';

const IdentificacionImagenesProcesoResultados = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Resultados Obtenidos en Identificación de Imágenes
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        position: 'relative'
      }}>
        {/* Indicador de fase */}
        <Chip 
          label="FASE 6: RESULTADOS FINALES" 
          sx={{ 
            position: 'absolute',
            top: 15,
            right: 15,
            bgcolor: '#16a085',
            color: 'white',
            fontWeight: 'bold'
          }}
        />

        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mt: 3 }}>
          <CheckCircleIcon sx={{ color: '#16a085', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Resultados Obtenidos</Typography>
            <Typography variant="body1" paragraph>
              Con la implementación del entrenamiento balanceado y las técnicas de ajuste optimizadas, los resultados mejoraron significativamente:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#e3f2fd', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #bbdefb',
              mb: 3
            }}>
              <Typography variant="h5" align="center" sx={{ color: '#1976d2', mb: 1 }}>
                95%
              </Typography>
              <Typography variant="body2" align="center" sx={{ fontWeight: 'bold' }}>
                de eficiencia en la identificación correcta de páginas con imágenes
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph>
              El análisis detallado de los resultados reveló mejoras sustanciales en todos los aspectos de la identificación:
            </Typography>
            
            <ul>
              <li>
                <Typography paragraph>
                  <strong>Reducción de falsos positivos:</strong> De un 18% inicial a menos del 4%, principalmente eliminando la confusión con marcas de agua.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Tasa de falsos negativos:</strong> Inferior al 2%, asegurando que prácticamente todas las imágenes relevantes eran detectadas correctamente.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Consistencia entre diferentes tipos de documentos:</strong> Rendimiento homogéneo independientemente de la época, estilo o calidad de digitalización del documento.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Eficiencia computacional:</strong> El proceso de clasificación binaria resultó ser muy eficiente, permitiendo procesar grandes volúmenes de páginas con recursos limitados.
                </Typography>
              </li>
            </ul>

            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <SmartToyIcon sx={{ color: '#2c3e50' }} />
              <Typography variant="subtitle1" fontWeight="bold">Evolución hacia Gemini</Typography>
            </Stack>
            
            <Typography variant="body1" paragraph>
              A pesar del éxito obtenido con el modelo entrenado, el equipo continuó explorando alternativas para mejorar aún más el sistema. Finalmente, se optó por utilizar el modelo Gemini, principalmente debido a que:
            </Typography>
            
            <Box sx={{ 
              bgcolor: '#fff8e1', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #ffe082',
              mb: 2
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Gemini entregaba resultados similares o superiores a los esperados
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • No requería un entrenamiento previo específico
              </Typography>
              <Typography variant="body1">
                • Ofrecía mayor flexibilidad para adaptarse a diversos tipos de documentos
              </Typography>
            </Box>

            <Typography variant="body1" paragraph>
              Las pruebas comparativas entre nuestro modelo entrenado específicamente y Gemini mostraron que este último ofrecía:
            </Typography>
            
            <ul>
              <li>
                <Typography paragraph>
                  <strong>Precisión ligeramente superior:</strong> Con una tasa de acierto del 97% frente al 95% de nuestro modelo entrenado.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Mayor robustez ante casos extremos:</strong> Mejor capacidad para manejar documentos con muy baja calidad o características atípicas.
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  <strong>Ventajas en términos de mantenimiento:</strong> Al ser un modelo de terceros en continua mejora, se beneficiaba de actualizaciones regulares sin esfuerzo adicional por nuestra parte.
                </Typography>
              </li>
            </ul>

            <Typography variant="body1" paragraph>
              Esta decisión permitió optimizar recursos y tiempo, manteniendo e incluso mejorando la calidad de los resultados en la identificación de imágenes en los documentos procesados. El sistema final resultó altamente eficaz para alimentar el siguiente paso del proceso: la generación de descripciones detalladas para las imágenes identificadas.
            </Typography>

            {/* Conclusión del proceso */}
            <Box sx={{ 
              bgcolor: '#e8f5e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c8e6c9',
              mt: 3,
              display: 'flex',
              alignItems: 'center'
            }}>
              <DoneAllIcon sx={{ color: '#2e7d32', mr: 1, fontSize: 28 }} />
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#2e7d32' }}>
                  Conclusión del Proceso de Identificación de Imágenes
                </Typography>
                <Typography variant="body2">
                  Con este sistema implementado, pudimos avanzar al siguiente desafío del proyecto: desarrollar métodos efectivos para la generación de descripciones significativas a partir de las imágenes correctamente identificadas.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default IdentificacionImagenesProcesoResultados; 