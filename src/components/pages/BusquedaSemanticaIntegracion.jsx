import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import SyncIcon from '@mui/icons-material/Sync';
import CloudIcon from '@mui/icons-material/Cloud';
import StorageIcon from '@mui/icons-material/Storage';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';

const BusquedaSemanticaIntegracion = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Cohere y Pinecone Trabajando Juntos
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
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SyncIcon />
            <Box>
              <Typography variant="h6">La Magia de la Integración</Typography>
              <Typography>Cómo Cohere y Pinecone trabajan juntos para encontrar lo que buscas</Typography>
            </Box>
          </Stack>
        </Box>

        {/* BLOQUE COMENTADO TEMPORALMENTE
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <RocketLaunchIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Cómo Trabajan Juntos?</Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                1. Escribes tu búsqueda<br/>
                2. Cohere la convierte en un código especial<br/>
                3. Pinecone busca códigos similares en su biblioteca<br/>
                4. El sistema te muestra los resultados más relevantes
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PrecisionManufacturingIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Un Ejemplo Simple</Typography>
              <Typography>
                Imagina que buscas "arte del renacimiento en Italia":
              </Typography>
              <Typography component="div" sx={{ pl: 2, mt: 1 }}>
                1. Cohere entiende que buscas sobre: arte, periodo histórico, ubicación<br/>
                2. Convierte esto en un código que captura todos estos conceptos<br/>
                3. Pinecone encuentra rápidamente textos con códigos similares<br/>
                4. Recibes resultados sobre Miguel Ángel, la Capilla Sixtina, Florencia, etc.
              </Typography>
              <Typography sx={{ mt: 2, fontStyle: 'italic', color: '#666' }}>
                "Es como tener un equipo de expertos trabajando juntos para encontrar exactamente lo que necesitas"
              </Typography>
            </Box>
          </Stack>
        </Box>
        */}

        {/* Nueva Sección: Detalles de la Integración */}
        <Box sx={{ p: 3, bgcolor: '#F8FAFF' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <StorageIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Cómo Organizamos Nuestra Biblioteca Digital?</Typography>
              <Typography sx={{ mb: 2 }}>
                Imagina nuestra biblioteca digital como un edificio muy organizado:
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>1. Creación de Índices 📚</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Es como crear diferentes salas en nuestra biblioteca. Cada sala (índice) está diseñada para guardar un tipo específico de información. En nuestro caso, existe una sala general para almacenar todo el contenido de la biblioteca (barpe-library).
              </Typography>
              <Typography sx={{ mb: 2, pl: 2, fontStyle: 'italic', color: '#666' }}>
                "En el caso de barpe-library, se crea un índice general para todos los tipos de contenido que se almacenan en la biblioteca."
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>2. Namespaces: Estanterías Especializadas 🗄️</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Dentro de cada sala, tenemos estanterías especiales (namespaces) que nos ayudan a organizar mejor la información. Por ejemplo, en la sala barpe-library, podríamos tener una estantería para "Literature" y otra para "Article".
              </Typography>
              <Typography sx={{ mb: 2, pl: 2, fontStyle: 'italic', color: '#666' }}>
                "En el caso de barpe-library, los namesspaces corresponden a los generos de cada uno de los libros que se almacenan en la biblioteca. El proceso es: 1. Se crea un índice general para todos los tipos de contenido que se almacenan en la biblioteca. 2. Se crean namespaces para cada uno de los generos de los libros que se almacenan en la biblioteca."
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>3. Vectores: La Magia de la Organización ✨</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Cuando un nuevo libro llega a nuestra biblioteca, Cohere lo lee y crea una especie de "etiqueta mágica" (vector) que describe perfectamente de qué trata. Pinecone guarda estas etiquetas de una manera muy inteligente, como si cada libro tuviera un GPS que nos permite encontrarlo instantáneamente.
              </Typography>
              <Typography sx={{ mb: 2, pl: 2, fontStyle: 'italic', color: '#666' }}>
                "En el caso de barpe-library, los vectores son el texto de los libros página a página, estos vectores son los que se almacenan en Pinecone dependiendo del namespace o genero al que pertenezcan a la par se guardan los metadatos de cada libro en Pinecone."
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>4. Proceso de Búsqueda Inteligente 🔍</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Cuando realizas una búsqueda, el sistema convierte tu pregunta en un formato especial (embedding) que permite encontrar coincidencias incluso cuando las palabras no son exactamente las mismas, pero el significado es similar.
              </Typography>
              <Typography sx={{ mb: 2, pl: 2, fontStyle: 'italic', color: '#666' }}>
                "En barpe-library, cuando buscas información, tu consulta se transforma en un vector similar a los almacenados, permitiendo encontrar contenido relacionado aunque use diferentes palabras para expresar las mismas ideas."
              </Typography>

              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Chip label="Organización Inteligente" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
                <Chip label="Búsqueda Instantánea" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
                <Chip label="Fácil de Mantener" sx={{ bgcolor: '#FFE8E8', color: '#7F1A1A' }} />
              </Stack>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default BusquedaSemanticaIntegracion; 