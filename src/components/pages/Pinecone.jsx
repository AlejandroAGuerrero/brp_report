import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import SearchIcon from '@mui/icons-material/Search';
import SpeedIcon from '@mui/icons-material/Speed';
import GroupIcon from '@mui/icons-material/Group';

const Pinecone = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Indexar los Vectores con una Base de Datos Especializada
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
            <StorageIcon />
            <Box>
              <Typography variant="h6">¿Qué es Pinecone?</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Descripción de Pinecone */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <StorageIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography>
                Pinecone es como una biblioteca digital muy especial que guarda y organiza información de una manera única. En lugar de guardar libros o documentos como lo haría una biblioteca tradicional, Pinecone guarda "vectores" - que son como huellas digitales matemáticas de nuestros documentos.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Uso en la Biblioteca Digital */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SearchIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Por qué lo usamos en nuestra Biblioteca Digital?</Typography>
              <Typography>
                Imagina que tienes miles de documentos y quieres encontrar rápidamente los más relevantes para una consulta específica.
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Búsqueda Ultrarrápida:</strong> Puede encontrar documentos similares en milisegundos, incluso entre millones de documentos.
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Búsqueda Inteligente:</strong> No solo busca palabras clave, sino que entiende el significado y contexto de los documentos.
                </Typography>
                <Typography variant="body1">
                  <strong>• Escalabilidad:</strong> Puede manejar grandes cantidades de documentos sin perder velocidad o precisión.
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Beneficios para Usuarios */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <GroupIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Beneficios para los Usuarios</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Resultados más precisos y relevantes en las búsquedas
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                • Respuestas instantáneas, sin importar cuántos documentos tengamos
              </Typography>
              <Typography variant="body1">
                • Capacidad de encontrar documentos relacionados incluso cuando no contienen exactamente las mismas palabras
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Ejemplo Simple */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SpeedIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Ejemplo Simple</Typography>
              <Typography sx={{ mb: 2 }}>
                Imagina que tienes estos documentos en tu biblioteca:
              </Typography>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body2" sx={{ fontFamily: 'monospace', mb: 1 }}>
                  📄 Doc1: "Las energías renovables son el futuro"
                </Typography>
                <Typography variant="body2" sx={{ fontFamily: 'monospace', mb: 1 }}>
                  📄 Doc2: "El sol como fuente de energía sostenible"
                </Typography>
                <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                  📄 Doc3: "Beneficios de la energía eólica"
                </Typography>
              </Box>
              <Typography sx={{ mb: 2 }}>
                Si buscas: "energía sustentable", Pinecone encontrará todos estos documentos porque entiende que:
              </Typography>
              <Box sx={{ 
                bgcolor: '#e3f2fd', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #90caf9' 
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ "sustentable" ≈ "sostenible" (similitud semántica)
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ "energía" está relacionado con "energías renovables"
                </Typography>
                <Typography variant="body2">
                  ✨ Todos los documentos están relacionados temáticamente
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Pinecone; 