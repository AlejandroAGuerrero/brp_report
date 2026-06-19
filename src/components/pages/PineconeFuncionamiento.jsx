import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import FolderSpecialIcon from '@mui/icons-material/FolderSpecial';
import BuildIcon from '@mui/icons-material/Build';

const PineconeFuncionamiento = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Cómo Funciona Pinecone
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
              <Typography variant="h6">Guía de Configuración de Pinecone</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Creación de Índice */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AddCircleOutlineIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Crear un Índice</Typography>
              <Typography>
                1. Accede al panel de control de Pinecone
              </Typography>
              <Typography>
                2. Haz clic en "Create Index"
              </Typography>
              <Typography>
                3. Configura los siguientes parámetros:
              </Typography>
              <Typography component="div" sx={{ pl: 2, mt: 1 }}>
                • Nombre del índice (único en tu cuenta)<br/>
                • Dimensión (debe coincidir con tus embeddings, ej: 1536 para OpenAI)<br/>
                • Métrica (cosine, euclidean, dotproduct)<br/>
                • Tipo de ambiente (desarrollo o producción)
              </Typography>
              <Typography sx={{ mt: 2 }}>
                4. Espera unos minutos mientras se crea el índice
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Namespaces */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <FolderSpecialIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Trabajar con Namespaces</Typography>
              <Typography>
                Los namespaces son contenedores lógicos dentro de un índice que permiten organizar y aislar diferentes conjuntos de datos.
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, fontWeight: 600 }}>
                Crear un Namespace:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                1. Selecciona tu índice en el panel<br/>
                2. Ve a la pestaña "Browse"<br/>
                3. Usa el selector de namespace<br/>
                4. Escribe el nombre del nuevo namespace<br/>
                5. Los namespaces se crean automáticamente al insertar datos
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Mejores Prácticas */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <BuildIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Mejores Prácticas</Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                Recomendaciones:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Usa nombres descriptivos para índices y namespaces<br/>
                • Mantén la dimensión consistente con tu modelo de embeddings<br/>
                • Utiliza namespaces para separar datos de diferentes fuentes o tipos<br/>
                • Monitorea el uso y rendimiento desde el dashboard<br/>
                • Implementa una estrategia de respaldo de datos
              </Typography>
              <Typography variant="body1" sx={{ mt: 2, fontWeight: 600 }}>
                Ejemplo de Organización:
              </Typography>
              <Typography>
                🗂️ Índice: "documentos-empresa"<br/>
                ├── 📁 Namespace: "politicas"<br/>
                ├── 📁 Namespace: "manuales"<br/>
                └── 📁 Namespace: "procedimientos"
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default PineconeFuncionamiento; 