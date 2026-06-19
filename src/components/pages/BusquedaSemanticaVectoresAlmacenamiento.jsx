/*
  - Integración con Pinecone
  - Estrategias de indexación
  - Gestión de metadatos
*/

import React, { useContext } from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import DataArrayIcon from '@mui/icons-material/DataArray';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import DataObjectIcon from '@mui/icons-material/DataObject';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const BusquedaSemanticaVectoresAlmacenamiento = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Vectores y Almacenamiento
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
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <StorageIcon />
            <Typography variant="h6">Almacenamiento Vectorial con Pinecone</Typography>
          </Stack>
        </Box>

        {/* Introducción a Pinecone */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <StorageIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Qué es Pinecone?</Typography>
              <Typography paragraph>
                Pinecone es una base de datos vectorial especializada, diseñada específicamente para almacenar, gestionar y buscar eficientemente grandes colecciones de embeddings vectoriales.
              </Typography>
              <Typography paragraph>
                Esta tecnología nos permite realizar búsquedas semánticas de alta velocidad, encontrando los vectores más similares a una consulta en cuestión de milisegundos, incluso con millones de registros.
              </Typography>
              
              <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                <Chip label="Alta Velocidad" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
                <Chip label="Escalable" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
                <Chip label="Serverless" sx={{ bgcolor: '#FFE8E8', color: '#7F1A1A' }} />
              </Stack>
            </Box>
          </Stack>
        </Box>

        {/* Estructura de Organización */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <DataArrayIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Estructura Organizativa</Typography>
              <Typography paragraph>
                Nuestra implementación de Pinecone está estructurada en diferentes niveles para optimizar la gestión y recuperación de información:
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>1. Índices</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Es como crear diferentes salas en nuestra biblioteca. Cada sala (índice) está diseñada para guardar un tipo específico de información. En nuestro caso, existe un índice general para almacenar todo el contenido de la biblioteca (barpe-library).
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>2. Namespaces</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Dentro de cada índice, organizamos los datos en namespaces según el tipo de contenido:
              </Typography>
              <Typography component="div" sx={{ pl: 4, mb: 2 }}>
                • DOCS: Para documentos generales<br/>
                • Book: Para libros completos<br/>
                • Literature: Para contenido literario<br/>
                • Article: Para artículos académicos<br/>
                • Book Chapter: Para capítulos individuales<br/>
                • Dataset: Para conjuntos de datos<br/>
                • Learning Object: Para materiales educativos
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>3. Vectores y Metadatos</Typography>
              <Typography sx={{ pl: 2 }}>
                Cada registro en Pinecone consta de tres componentes principales:
              </Typography>
              <Typography component="div" sx={{ pl: 4 }}>
                • ID único: Identificador para cada fragmento de texto<br/>
                • Vector: El embedding generado por Cohere<br/>
                • Metadatos: Información adicional como título, autor, página, etc.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Estrategias de Indexación */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <DataObjectIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Estrategias de Indexación</Typography>
              <Typography paragraph>
                Para optimizar el rendimiento y la precisión de nuestras búsquedas, implementamos varias estrategias clave:
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Chunking Inteligente</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Dividimos el contenido en unidades semánticas significativas (párrafos o secciones) en lugar de páginas completas. Esto proporciona un mejor equilibrio entre contexto semántico y granularidad.
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Metadatos Enriquecidos</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Asociamos cada vector con metadatos detallados que permiten filtrado avanzado durante las búsquedas, combinando así la potencia de las búsquedas semánticas con filtros tradicionales.
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Índices Optimizados</Typography>
              <Typography sx={{ pl: 2 }}>
                Configuramos los índices con dimensionalidad adecuada (384 dimensiones) y métrica de similitud optimizada (coseno) para nuestro caso de uso específico.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Rendimiento y Escalabilidad */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SpeedIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Rendimiento y Escalabilidad</Typography>
              <Typography paragraph>
                Pinecone ofrece características excepcionales de rendimiento que son cruciales para nuestra biblioteca digital:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Búsquedas en milisegundos incluso con millones de vectores<br/>
                • Escalabilidad automática para adaptarse a volúmenes crecientes de datos<br/>
                • Arquitectura serverless que elimina la necesidad de gestionar infraestructura<br/>
                • Alta disponibilidad con redundancia geográfica
              </Typography>
              <Typography sx={{ mt: 2 }}>
                Con nuestra colección de más de 50,000 páginas de contenido, estas características nos permiten mantener tiempos de respuesta consistentemente rápidos sin comprometer la calidad de los resultados.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Seguridad y Gestión */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SecurityIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Seguridad y Gestión</Typography>
              <Typography paragraph>
                La implementación incluye medidas robustas para proteger y gestionar eficientemente nuestros datos:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Autenticación segura mediante API keys<br/>
                • Cifrado de datos en tránsito y en reposo<br/>
                • Herramientas de monitoreo y diagnóstico<br/>
                • Capacidad de respaldo y recuperación
              </Typography>
              <Typography sx={{ mt: 2, fontStyle: 'italic' }}>
                Nuestra arquitectura permite operaciones administrativas como limpiar namespaces específicos, verificar estadísticas de vectores y gestionar el ciclo de vida de los índices de manera eficiente.
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default BusquedaSemanticaVectoresAlmacenamiento;