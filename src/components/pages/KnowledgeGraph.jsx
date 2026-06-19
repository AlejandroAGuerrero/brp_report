import React from 'react';
import { Typography, Box, Paper, Stack, Chip } from '@mui/material';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import PsychologyIcon from '@mui/icons-material/Psychology';
import SchemaIcon from '@mui/icons-material/Schema';

const KnowledgeGraph = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Knowledge Graphs: El Mapa del Conocimiento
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
            <AccountTreeIcon />
            <Box>
              <Typography variant="h6">¿Qué son los Knowledge Graphs?</Typography>
              <Typography>Una red inteligente de información interconectada</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Explicación */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SchemaIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Concepto Simple</Typography>
              <Typography>
                Imagina una telaraña gigante donde cada punto representa un concepto o idea, y los hilos que los conectan 
                representan las relaciones entre ellos. Así funcionan los Knowledge Graphs: conectan información de manera 
                que tiene sentido, igual que nuestro cerebro conecta ideas.
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Chip label="Conexiones Inteligentes" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
                <Chip label="Contextual" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
              </Stack>
            </Box>
          </Stack>
        </Box>

        {/* Diagrama de Knowledge Graph */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Typography variant="subtitle1" gutterBottom sx={{ color: '#4070F4', fontWeight: 'medium' }}>
            Ejemplo Visual de un Knowledge Graph
          </Typography>
          <Box sx={{ 
            p: 2, 
            borderRadius: 2,
            border: '1px solid #e9ecef'
          }}>
            <svg width="100%" height="200" viewBox="0 0 400 200">
              {/* Nodos */}
              <circle cx="200" cy="100" r="30" fill="#4070F4" opacity="0.8" />
              <circle cx="100" cy="50" r="25" fill="#6E8EF7" opacity="0.8" />
              <circle cx="300" cy="50" r="25" fill="#6E8EF7" opacity="0.8" />
              <circle cx="100" cy="150" r="25" fill="#6E8EF7" opacity="0.8" />
              <circle cx="300" cy="150" r="25" fill="#6E8EF7" opacity="0.8" />

              {/* Conexiones */}
              <line x1="200" y1="100" x2="100" y2="50" stroke="#4070F4" strokeWidth="2" />
              <line x1="200" y1="100" x2="300" y2="50" stroke="#4070F4" strokeWidth="2" />
              <line x1="200" y1="100" x2="100" y2="150" stroke="#4070F4" strokeWidth="2" />
              <line x1="200" y1="100" x2="300" y2="150" stroke="#4070F4" strokeWidth="2" />

              {/* Textos */}
              <text x="200" y="105" textAnchor="middle" fill="white" fontSize="12">Concepto</text>
              <text x="100" y="55" textAnchor="middle" fill="white" fontSize="10">Atributo 1</text>
              <text x="300" y="55" textAnchor="middle" fill="white" fontSize="10">Atributo 2</text>
              <text x="100" y="155" textAnchor="middle" fill="white" fontSize="10">Atributo 3</text>
              <text x="300" y="155" textAnchor="middle" fill="white" fontSize="10">Atributo 4</text>
            </svg>
          </Box>
          <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', mt: 1, color: '#666' }}>
            Un concepto central conectado con sus atributos y relaciones
          </Typography>
        </Box>

        {/* Beneficios */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <EmojiObjectsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Beneficios frente a otros métodos</Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                • Comprensión contextual: Entiende no solo las palabras, sino sus relaciones<br/>
                • Navegación intuitiva: Permite "saltar" entre conceptos relacionados<br/>
                • Descubrimiento de patrones: Encuentra conexiones no obvias<br/>
                • Respuestas más precisas: Utiliza el contexto para mejorar resultados<br/>
                • Actualización dinámica: El conocimiento crece y evoluciona naturalmente
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* IA y Knowledge Graphs */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PsychologyIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Por qué los agentes de IA necesitan Knowledge Graphs?</Typography>
              <Typography>
                Los agentes de IA son como estudiantes que necesitan una biblioteca bien organizada para aprender y 
                responder preguntas. Los Knowledge Graphs proporcionan:
              </Typography>
              <Typography component="div" sx={{ pl: 2, mt: 1 }}>
                • Contexto rico para entender preguntas complejas<br/>
                • Base de conocimiento estructurada para razonamiento<br/>
                • Capacidad para hacer inferencias lógicas<br/>
                • Mejor comprensión de relaciones entre conceptos
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Búsqueda Semántica */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CompareArrowsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Uso en Búsqueda Semántica</Typography>
              <Typography sx={{ mb: 2 }}>
                En la búsqueda semántica, los Knowledge Graphs actúan como un mapa que guía al sistema para encontrar 
                información relevante:
              </Typography>
              <Box sx={{ 
                p: 2, 
                bgcolor: '#f8f9fa', 
                borderRadius: 2,
                border: '1px solid #e9ecef'
              }}>
                <img 
                  src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxkZWZzPgogICAgICA8bWFya2VyIGlkPSJhcnJvdyIgbWFya2VyV2lkdGg9IjEwIiBtYXJrZXJIZWlnaHQ9IjEwIiByZWZ4PSI5IiByZWZ5PSI1IiBvcmllbnQ9ImF1dG8iPgogICAgICAgIDxwYXRoIGQ9Ik0wLDAgTDEwLDUgTDAsMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzRjYWY1MCIvPgogICAgICA8L21hcmtlcj4KICAgIDwvZGVmcz4KCiAgICA8IS0tIE5vZG9zIC0tPgogICAgPGNpcmNsZSBjeD0iMjUwIiBjeT0iNTAiIHI9IjMwIiBmaWxsPSIjNDA3MEY0IiBvcGFjaXR5PSIwLjgiLz4KICAgIDx0ZXh0IHg9IjI1MCIgeT0iNTUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IndoaXRlIj5CdXNxdWVkYTwvdGV4dD4KCiAgICA8Y2lyY2xlIGN4PSIxNTAiIGN5PSIxNTAiIHI9IjMwIiBmaWxsPSIjNDA3MEY0IiBvcGFjaXR5PSIwLjgiLz4KICAgIDx0ZXh0IHg9IjE1MCIgeT0iMTU1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSI+Q29udGV4dG88L3RleHQ+CgogICAgPGNpcmNsZSBjeD0iMzUwIiBjeT0iMTUwIiByPSIzMCIgZmlsbD0iIzQwNzBGNCIgb3BhY2l0eT0iMC44Ii8+CiAgICA8dGV4dCB4PSIzNTAiIHk9IjE1NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiPlJlbGFjaW9uZXM8L3RleHQ+CgogICAgPGNpcmNsZSBjeD0iMjUwIiBjeT0iMjUwIiByPSIzMCIgZmlsbD0iIzQwNzBGNCIgb3BhY2l0eT0iMC44Ii8+CiAgICA8dGV4dCB4PSIyNTAiIHk9IjI1NSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0id2hpdGUiPlJlc3VsdGFkb3M8L3RleHQ+CgogICAgPCEtLSBDb25leGlvbmVzIC0tPgogICAgPGxpbmUgeDE9IjI1MCIgeTE9IjgwIiB4Mj0iMTUwIiB5Mj0iMTIwIiBzdHJva2U9IiM0Y2FmNTAiIG1hcmtlci1lbmQ9InVybCgjYXJyb3cpIi8+CiAgICA8bGluZSB4MT0iMjUwIiB5MT0iODAiIHgyPSIzNTAiIHkyPSIxMjAiIHN0cm9rZT0iIzRjYWY1MCIgbWFya2VyLWVuZD0idXJsKCNhcnJvdykiLz4KICAgIDxsaW5lIHgxPSIxNTAiIHkxPSIxODAiIHgyPSIyNTAiIHkyPSIyMjAiIHN0cm9rZT0iIzRjYWY1MCIgbWFya2VyLWVuZD0idXJsKCNhcnJvdykiLz4KICAgIDxsaW5lIHgxPSIzNTAiIHkxPSIxODAiIHgyPSIyNTAiIHkyPSIyMjAiIHN0cm9rZT0iIzRjYWY1MCIgbWFya2VyLWVuZD0idXJsKCNhcnJvdykiLz4KPC9zdmc+" 
                  alt="Diagrama de Knowledge Graph" 
                  style={{ width: '100%', height: 'auto' }}
                />
              </Box>
              <Typography sx={{ mt: 2, fontStyle: 'italic', color: '#666' }}>
                "Los Knowledge Graphs son como un GPS para la información: te ayudan a llegar al destino correcto 
                entendiendo el contexto del viaje"
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default KnowledgeGraph; 