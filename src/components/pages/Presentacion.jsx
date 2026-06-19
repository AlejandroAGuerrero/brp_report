import React, { useContext } from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import BuildIcon from '@mui/icons-material/Build';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Presentacion = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      position: 'relative',
    }}>
      <ScrollToTop />

      <Box sx={{ width: '100%', maxWidth: 800 }}>
        <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
          Presentación del Proyecto
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%'
      }}>
        {/* Fecha de Inicio */}
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' 
          }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CalendarTodayIcon />
              <Typography variant="h6">Fecha de Inicio</Typography>
              <Typography>Julio 2024</Typography>
          </Stack>
        </Box>

        {/* Resumen */}
        <Box sx={{ 
          p: 3
        }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <MenuBookIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Resumen</Typography>
              <Typography paragraph>
              Barpe es una biblioteca virtual que reúne una colección de libros, principalmente de arte, con texto reconocido e indexado mediante un sistema Solr.
              </Typography>
              <Typography paragraph>
              En esta nueva versión, Barpe incorpora modelos de inteligencia artificial para transcribir textos con mayor precisión y un buscador semántico que facilita búsquedas más contextuales y relevantes.
              </Typography>
              <Typography paragraph sx={{ 
                fontStyle: 'italic', 
                color: '#4070F4',
                fontWeight: 500
              }}>
                "Una herramienta inteligente para descubrir, entender y gestionar tu biblioteca digital."
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Objetivo */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <TrackChangesIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Objetivos</Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2 }}>
                1. Transcripción de textos de los libros originales a una precisión del 95%
              </Typography>
              <Typography paragraph>
                Específico: Realizar transcripción de los libros de arte asegurando que las transcripciones sean lo más precisas al original, aparte de, realizar estos procesos en todas las páginas en un tiempo de no mas de 4 meses.
              </Typography>
              <Typography paragraph>
                Medible: Alcanzar una precisión del 95% en la transcripción de los textos y realizar las transcripciones de los libros en un tiempo de no mas de 4 meses.
              </Typography>
              <Typography paragraph>
                Alcanzable: Utilizar modelos de OpenAI avanzados para lograr la precisión deseada y modificar metodos de conversión para reducir tiempos de procesamiento.
              </Typography>
              <Typography paragraph>
                Realista: Dada la tecnología actual y los recursos disponibles, es factible alcanzar esta precisión con un enfoque adecuado en la calidad de los datos, entrenamiento de modelos y herramientas de conversión de formatos.
              </Typography>
              <Typography paragraph>
                Tiempo limitado: Completar la transcripción y limpieza de textos para el 30 de septiembre de 2024.
              </Typography>
              <Typography paragraph sx={{ color: '#1565C0', fontWeight: 500 }}>
                Progreso: Se ha obtenido por el momento una precisión en las transcripciones de un rango de entre 85% - 90%
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 3 }}>
                2. Detección de imágenes dentro de las páginas de los libros
              </Typography>
              <Typography paragraph>
                Específico: Identificar y clasificar las páginas que contienen imágenes dentro de los libros de arte.
              </Typography>
              <Typography paragraph>
                Medible: Lograr una tasa de detección del 98% de las páginas con imágenes.
              </Typography>
              <Typography paragraph>
                Alcanzable: Implementar modelos de IA para la detección de imágenes y realizar entrenamientos para mejorar la precisión de detección.
              </Typography>
              <Typography paragraph>
                Realista: Los avances en visión por computadora y la disponibilidad de herramientas como OpenAI hacen que este objetivo sea realista con un enfoque adecuado.
              </Typography>
              <Typography paragraph>
                Tiempo limitado: Completar la detección de imágenes para el 15 de octubre de 2024.
              </Typography>
              <Typography paragraph sx={{ color: '#1565C0', fontWeight: 500 }}>
                Progreso: Se ha alcanzado una una efectividad en la identificación de páginas de hasta un 98%
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 3 }}>
                3. Descripción de las imágenes detectadas
              </Typography>
              <Typography paragraph>
                Específico: Identificar y generar descripciones para todas las imágenes presentes en las páginas de los libros, asegurando una cobertura completa.
              </Typography>
              <Typography paragraph>
                Medible: Lograr detectar y describir el 95% de las imágenes presentes en los libros procesados.
              </Typography>
              <Typography paragraph>
                Alcanzable: Implementar un sistema de detección de imágenes robusto y un procesamiento secuencial para asegurar que cada imagen sea procesada.
              </Typography>
              <Typography paragraph>
                Realista: Con los algoritmos actuales de visión por computadora es posible identificar todas las imágenes en un documento estructurado.
              </Typography>
              <Typography paragraph>
                Tiempo limitado: Completar la detección y descripción completa de imágenes para el 30 de octubre de 2024.
              </Typography>
              <Typography paragraph sx={{ color: '#1565C0', fontWeight: 500 }}>
                Progreso: Se ha alcanzado un 95% de cobertura en la detección de imágenes en los libros procesados
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 3 }}>
                4. Calidad de Descripción de las imágenes detectadas
              </Typography>
              <Typography paragraph>
                Específico: Generar descripciones textuales para imágenes o ilustraciones, incluyendo detalles sobre texturas, composición, elementos representados y contexto historico.
              </Typography>
              <Typography paragraph>
                Medible: Alcanzar una precisión del 90% en la descripción detallada de los elementos visuales (formas, sujetos y estilo artístico).
              </Typography>
              <Typography paragraph>
                Alcanzable: Utilizar modelos de IA con visión de imágenes y generación de lenguaje natural.
              </Typography>
              <Typography paragraph>
                Realista: Los modelos actuales permiten identificar y describir elementos visuales complejos, especialmente en obras de arte documentadas.
              </Typography>
              <Typography paragraph>
                Tiempo limitado: Alcanzar la calidad de 90% de las descripciones para el 30 de octubre de 2024.
              </Typography>
              <Typography paragraph sx={{ color: '#1565C0', fontWeight: 500 }}>
                Progreso: Se ha alcanzado un rango de calidad descriptiva de 87% - 90% en términos de precisión y detalle
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 3 }}>
                5. Implementación de búsqueda semántica 
              </Typography>
              <Typography paragraph>
                Específico: Desarrollar e implementar un sistema de búsqueda semántica utilizando embeddings y bases de datos vectoriales.
              </Typography>
              <Typography paragraph>
                Medible: Lograr un tiempo de respuesta promedio de menos de 2 segundos por consulta y una precisión del 85% en los resultados de búsqueda.
              </Typography>
              <Typography paragraph>
                Alcanzable: Aprovechar las capacidades de las estructuras de bases de datos vectoriales y embeddings para lograr busquedas de contexto semantico.
              </Typography>
              <Typography paragraph>
                Realista: Dada la escalabilidad de bases de datos y la eficiencia de la conversión vectorial de embeddings, este objetivo es realista con una implementación adecuada.
              </Typography>
              <Typography paragraph>
                Tiempo limitado: Implementar y probar el sistema de búsqueda semántica para el 15 de noviembre de 2024.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Herramientas */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <BuildIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Herramientas</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                <Chip label="Python" sx={{ bgcolor: '#E8F6FF', color: '#0277BD' }} />
                <Chip label="Open AI" sx={{ bgcolor: '#F5F5F5', color: '#424242' }} />
                <Chip label="Fine Tuning" sx={{ bgcolor: '#FFF3E0', color: '#E65100' }} />
                <Chip label="Direct Preference Optimization" sx={{ bgcolor: '#E8EAF6', color: '#3F51B5' }} />
                <Chip label="Cohere" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
                <Chip label="Pinecone" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
                <Chip label="MySQL" sx={{ bgcolor: '#E3F2FD', color: '#1565C0' }} />
                <Chip label="Cursor" sx={{ bgcolor: '#FFF3E0', color: '#F57C00' }} />
              </Stack>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Presentacion;