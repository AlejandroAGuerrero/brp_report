import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import { FilterList, Search, PrecisionManufacturing } from '@mui/icons-material';

const RerankProcess = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Proceso Integrado de Búsqueda Semántica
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
            <PrecisionManufacturing />
            <Box>
              <Typography variant="h6">Búsqueda Inteligente y Refinamiento</Typography>
              <Typography>Cómo encontramos exactamente lo que necesitas en nuestra biblioteca digital</Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ p: 3, bgcolor: '#F8FAFF' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <Search sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Proceso de Búsqueda Inteligente 🔍</Typography>
              <Typography sx={{ mb: 2 }}>
                Cuando realizas una búsqueda en nuestra biblioteca digital:
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>1. Transformación de la Consulta ✨</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Tu búsqueda se transforma en un código especial que entiende el significado profundo de tu consulta, 
                permitiendo encontrar resultados relevantes incluso cuando uses palabras diferentes.
              </Typography>
              <Typography sx={{ mb: 2, pl: 2, fontStyle: 'italic', color: '#666' }}>
                "Por ejemplo, si buscas 'origen del universo', el sistema entenderá que también te pueden interesar 
                términos como 'big bang' o 'cosmología'."
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>2. Recuperación de Información 📚</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                El sistema examina toda la biblioteca y encuentra los pasajes más relevantes, devolviéndote:
              </Typography>
              <Typography component="div" sx={{ pl: 4, mb: 2 }}>
                • Título del libro y autor<br/>
                • Año de publicación<br/>
                • Número exacto de página<br/>
                • Fragmento relevante del texto<br/>
                • Género o categoría del libro
              </Typography>
              <Typography sx={{ mb: 2, pl: 2, fontStyle: 'italic', color: '#666' }}>
                "Cada resultado incluye todos los metadatos necesarios para localizar exactamente la información."
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>3. Refinamiento Inteligente 🎯</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Los resultados se ordenan considerando:
              </Typography>
              <Typography component="div" sx={{ pl: 4, mb: 2 }}>
                • Relevancia con tu búsqueda<br/>
                • Calidad de la fuente<br/>
                • Precisión del fragmento<br/>
                • Actualidad de la información
              </Typography>
              <Typography sx={{ mb: 2, pl: 2, fontStyle: 'italic', color: '#666' }}>
                "Es como tener un bibliotecario experto que no solo encuentra los libros, sino que marca 
                exactamente las páginas más relevantes para tu investigación."
              </Typography>

              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Chip label="Búsqueda Precisa" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
                <Chip label="Resultados Relevantes" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
                <Chip label="Información Detallada" sx={{ bgcolor: '#FFE8E8', color: '#7F1A1A' }} />
              </Stack>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default RerankProcess; 