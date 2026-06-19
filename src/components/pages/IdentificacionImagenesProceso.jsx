/*
 - Investigación y análisis de pruebas
  - Técnicas de ajuste de modelos
  - Resultados obtenidos
*/

import React from 'react';
import { Typography, Box, Paper, Stack, Divider, Link } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import SchoolIcon from '@mui/icons-material/School';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import TableChartIcon from '@mui/icons-material/TableChart';

const IdentificacionImagenesProceso = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Proceso de Mejora en la Identificación de Imágenes
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 3, 
        borderRadius: 2, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Investigación y análisis de pruebas */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <SchoolIcon sx={{ color: '#2980b9', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Investigación y Análisis de Pruebas</Typography>
            <Typography variant="body1" paragraph>
              Considerando que para este punto del proyecto ya se contaba con experiencia en el entrenamiento con imágenes, el equipo dedicó tiempo a investigar las mejores prácticas para este tipo de casos específicos de identificación visual en documentos históricos.
            </Typography>
            <Typography variant="body1" paragraph>
              Tras analizar los resultados de las pruebas iniciales y los problemas encontrados con los falsos positivos, se determinó que un enfoque más sistemático y específico sería necesario para mejorar la precisión del sistema.
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Técnicas de ajuste de modelos */}
        <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mb: 3 }}>
          <BarChartIcon sx={{ color: '#8e44ad', mt: 0.5 }} />
          <Box>
            <Typography variant="h6" gutterBottom>Técnicas de Ajuste de Modelos</Typography>
            <Typography variant="body1" paragraph>
              Se optó por implementar un enfoque de entrenamiento con respuesta binaria, clasificando las páginas en dos categorías simples:
            </Typography>
            <Box sx={{ 
              bgcolor: '#f8f9fa', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #e0e0e0',
              mb: 2 
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • <strong>Con imagen:</strong> Páginas que contienen ilustraciones, diagramas o elementos visuales significativos
              </Typography>
              <Typography variant="body1">
                • <strong>Sin imagen:</strong> Páginas que únicamente contienen texto o elementos decorativos no relevantes
              </Typography>
            </Box>
            
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <TableChartIcon sx={{ color: '#27ae60' }} />
              <Typography variant="subtitle1" fontWeight="bold">Conjunto de Datos Balanceado</Typography>
            </Stack>
            <Typography variant="body1" paragraph>
              Para garantizar un entrenamiento equilibrado, se preparó un compendio de datos proporcional que consistía en:
            </Typography>
            <Box sx={{ 
              bgcolor: '#f1f8e9', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid #c5e1a5',
              mb: 2
            }}>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • 75 páginas que claramente contenían imágenes significativas
              </Typography>
              <Typography variant="body1">
                • 75 páginas que no contenían imágenes (solo texto o elementos no relevantes)
              </Typography>
            </Box>
            
            <Typography variant="body1" paragraph>
              Esta metodología de datos balanceados es fundamental para evitar sesgos en el modelo de aprendizaje. Se seleccionaron cuidadosamente ejemplos diversos que representaran la variedad de casos que el sistema encontraría en la práctica.
            </Typography>
            
            <Typography variant="body1" paragraph>
              La tabla de entrenamiento utilizada se puede consultar en: 
              <Link 
                href="https://docs.google.com/spreadsheets/d/1BrzZC5uzeI_DNnt-2bjfe-_SSSZu5OPMIPboLgHdCq0/edit?gid=0#gid=0" 
                target="_blank"
                rel="noopener noreferrer"
                sx={{ ml: 1 }}
              >
                Ver tabla de entrenamiento
              </Link>
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Resultados obtenidos */}
        <Stack direction="row" alignItems="flex-start" spacing={2}>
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

            <Typography variant="body1">
              Esta decisión permitió optimizar recursos y tiempo, manteniendo e incluso mejorando la calidad de los resultados en la identificación de imágenes en los documentos procesados.
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
};

export default IdentificacionImagenesProceso;