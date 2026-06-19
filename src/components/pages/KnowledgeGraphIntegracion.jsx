import React from 'react';
import { Typography, Box, Paper, Stack, Divider, Modal, Button, IconButton } from '@mui/material';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import SettingsIcon from '@mui/icons-material/Settings';
import StorageIcon from '@mui/icons-material/Storage';
import DataObjectIcon from '@mui/icons-material/DataObject';
import SearchIcon from '@mui/icons-material/Search';
import ApiIcon from '@mui/icons-material/Api';
import CloseIcon from '@mui/icons-material/Close';
import InfoIcon from '@mui/icons-material/Info';
import { useState } from 'react';

const KnowledgeGraphIntegracion = () => {
  const [openNeo4jModal, setOpenNeo4jModal] = useState(false);

  const handleOpenNeo4jModal = () => setOpenNeo4jModal(true);
  const handleCloseNeo4jModal = () => setOpenNeo4jModal(false);

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Integración de Knowledge Graphs en la Biblioteca Digital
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
            <IntegrationInstructionsIcon />
            <Box>
              <Typography variant="h6">Cómo Integramos Knowledge Graphs</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Paso 1: Definir la estructura */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SettingsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Paso 1: Definir la Estructura del Knowledge Graph</Typography>
              <Typography sx={{ mb: 2 }}>
                Antes de comenzar, necesitamos definir los elementos básicos de nuestro grafo de conocimiento:
              </Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Entidades:</strong> Son los "objetos" principales como libros, autores, temas, conceptos, etc.
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Relaciones:</strong> Conexiones entre entidades (ej: "escrito-por", "trata-sobre", "publicado-en")
                </Typography>
                <Typography variant="body1">
                  <strong>• Atributos:</strong> Características de cada entidad (ej: título, fecha, descripción)
                </Typography>
              </Box>
              <Typography>
                Es como crear un mapa que muestra cómo se conectan todos los elementos de nuestra biblioteca digital.
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Divider />

        {/* Paso 2: Extraer entidades y relaciones */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <DataObjectIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Paso 2: Extraer Entidades y Relaciones del Texto</Typography>
              <Typography sx={{ mb: 2 }}>
                Utilizamos tecnología de Procesamiento de Lenguaje Natural (NLP) para "leer" automáticamente los documentos y encontrar:
              </Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Personas:</strong> Autores, investigadores, personajes históricos
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Conceptos:</strong> Teorías, ideas, temas principales
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Lugares:</strong> Ubicaciones geográficas, instituciones
                </Typography>
                <Typography variant="body1">
                  <strong>• Conexiones:</strong> Cómo se relacionan entre sí
                </Typography>
              </Box>
              <Typography>
                Es como tener un asistente que lee todos los documentos y crea fichas con la información más importante y sus conexiones.
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Divider />

        {/* Paso 3: Generar embeddings */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <StorageIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Paso 3: Generar Embeddings de Entidades</Typography>
              <Typography sx={{ mb: 2 }}>
                Convertimos cada entidad en una "huella digital matemática" (embedding) usando Cohere:
              </Typography>
              <Box sx={{ 
                bgcolor: '#e3f2fd', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #90caf9',
                mb: 2 
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ Cada entidad (autor, libro, concepto) se convierte en un vector numérico
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  ✨ Entidades similares tienen vectores similares
                </Typography>
                <Typography variant="body2">
                  ✨ Estos vectores se almacenan en Pinecone para búsquedas rápidas
                </Typography>
              </Box>
              <Typography>
                Es como crear un mapa donde elementos similares están cerca unos de otros, facilitando encontrar conexiones.
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Divider />

        {/* Paso 4: Almacenar relaciones */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AccountTreeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Paso 4: Almacenar Relaciones en una Base de Datos de Grafos</Typography>
              <Typography sx={{ mb: 2 }}>
                Utilizamos Neo4j (una base de datos especializada en grafos) para guardar cómo se conectan todas las entidades:
              </Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Nodos:</strong> Representan entidades (autores, libros, conceptos)
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Conexiones:</strong> Muestran relaciones entre nodos (ej: "Gabriel García Márquez" → ESCRIBIÓ → "Cien años de soledad")
                </Typography>
                <Typography variant="body1">
                  <strong>• Propiedades:</strong> Información adicional sobre cada nodo o relación
                </Typography>
              </Box>
              <Typography>
                Es como crear una red de conexiones que permite navegar entre conceptos relacionados.
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Divider />

        {/* Paso 5: Consultar el Knowledge Graph */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SearchIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>
                Paso 5: Consultar el Knowledge Graph
                <IconButton 
                  size="small" 
                  sx={{ ml: 1, color: '#4070F4' }} 
                  onClick={handleOpenNeo4jModal}
                  aria-label="Información sobre Neo4j"
                >
                  <InfoIcon fontSize="small" />
                </IconButton>
              </Typography>
              <Typography sx={{ mb: 2 }}>
                Combinamos Pinecone y Neo4j para responder preguntas complejas:
              </Typography>
              <Box sx={{ 
                bgcolor: '#e3f2fd', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #90caf9',
                mb: 2 
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  1️⃣ Buscamos entidades similares a la consulta en Pinecone
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  2️⃣ Exploramos las relaciones de esas entidades en Neo4j
                </Typography>
                <Typography variant="body2">
                  3️⃣ Combinamos los resultados para ofrecer respuestas completas
                </Typography>
              </Box>
              <Typography sx={{ mb: 2 }}>
                <strong>Ejemplo:</strong> Si preguntas "¿Qué otros autores escribieron sobre realismo mágico como García Márquez?"
              </Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0'
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Encontramos "García Márquez" y "realismo mágico" (Pinecone)
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Identificamos que García Márquez ESCRIBIÓ obras con ESTILO "realismo mágico" (Neo4j)
                </Typography>
                <Typography variant="body2">
                  • Buscamos otros autores que ESCRIBIERON obras con el mismo ESTILO (Neo4j)
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Modal explicativo de Neo4j */}
        <Modal
          open={openNeo4jModal}
          onClose={handleCloseNeo4jModal}
          aria-labelledby="neo4j-modal-title"
          aria-describedby="neo4j-modal-description"
        >
          <Paper sx={{ 
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: '90%', sm: 600 },
            maxHeight: '90vh',
            overflow: 'auto',
            p: 0,
            borderRadius: 4,
            boxShadow: 24,
          }}>
            {/* Encabezado del Modal */}
            <Box sx={{ 
              p: 2, 
              background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
              color: 'white',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <Typography variant="h6" id="neo4j-modal-title">
                ¿Qué es Neo4j?
              </Typography>
              <IconButton 
                size="small" 
                onClick={handleCloseNeo4jModal} 
                sx={{ color: 'white' }}
                aria-label="Cerrar modal"
              >
                <CloseIcon />
              </IconButton>
            </Box>
            
            {/* Contenido del Modal */}
            <Box sx={{ p: 3 }} id="neo4j-modal-description">
              <Typography variant="body1" paragraph>
                <strong>Neo4j es como un bibliotecario experto</strong> que no solo conoce todos los libros, sino que también recuerda perfectamente cómo se relacionan entre sí: qué autores escribieron qué obras, qué temas están conectados, y qué libros se influenciaron mutuamente.
              </Typography>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 2, color: '#4070F4' }}>
                ¿Cómo funciona?
              </Typography>
              
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Guarda "libros":</strong> Cada libro en la biblioteca se guarda como un nodo con toda su información (título, año, editorial)
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Guarda "autores":</strong> Cada autor también es un nodo con su información (nombre, nacionalidad, época)
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Crea "conexiones":</strong> Establece relaciones como "Gabriel García Márquez ESCRIBIÓ Cien años de soledad"
                </Typography>
                <Typography variant="body1">
                  <strong>• Conecta "temas":</strong> Relaciona libros con sus temas, géneros o conceptos (ej: "Cien años de soledad PERTENECE AL GÉNERO Realismo mágico")
                </Typography>
              </Box>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 2, color: '#4070F4' }}>
                Un ejemplo con libros
              </Typography>
              
              <Box sx={{ 
                bgcolor: '#e3f2fd', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #90caf9',
                mb: 2 
              }}>
                <Typography variant="body2" paragraph>
                  Imagina que tienes estos libros en tu biblioteca digital:
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • "Cien años de soledad" <strong>ESCRITO POR</strong> Gabriel García Márquez
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • "Cien años de soledad" <strong>PERTENECE AL GÉNERO</strong> "Realismo mágico"
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • "La casa de los espíritus" <strong>ESCRITO POR</strong> Isabel Allende
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • "La casa de los espíritus" <strong>PERTENECE AL GÉNERO</strong> "Realismo mágico"
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Gabriel García Márquez <strong>NACIÓ EN</strong> Colombia
                </Typography>
                <Typography variant="body2">
                  • Isabel Allende <strong>NACIÓ EN</strong> Chile
                </Typography>
              </Box>
              
              <Typography variant="body1" paragraph>
                Con Neo4j, puedes hacer preguntas como:
              </Typography>
              
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  • ¿Qué otros libros de realismo mágico tenemos en la biblioteca?
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  • ¿Qué autores latinoamericanos escribieron sobre realismo mágico?
                </Typography>
                <Typography variant="body1">
                  • ¿Qué otros libros escribió el autor de "Cien años de soledad"?
                </Typography>
              </Box>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 2, color: '#4070F4' }}>
                ¿Por qué es importante para nuestra biblioteca digital?
              </Typography>
              
              <Typography variant="body1" paragraph>
                Una biblioteca tradicional solo te permite buscar por título, autor o tema. Neo4j va más allá: puede encontrar conexiones como "libros de autores que fueron influenciados por Gabriel García Márquez" o "obras que tratan sobre la historia de Colombia escritas por autores chilenos".
              </Typography>
              
              <Typography variant="body1">
                Es como tener un bibliotecario que conoce no solo cada libro, sino todas las conexiones ocultas entre ellos, permitiéndote descubrir relaciones que ni siquiera sabías que existían.
              </Typography>
            </Box>
            
            {/* Pie del Modal */}
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <Button 
                onClick={handleCloseNeo4jModal} 
                variant="contained" 
                sx={{ 
                  bgcolor: '#4070F4',
                  '&:hover': {
                    bgcolor: '#3060E0',
                  }
                }}
              >
                Entendido
              </Button>
            </Box>
          </Paper>
        </Modal>

        <Divider />

        {/* Paso 6: Integración con la aplicación */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <ApiIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Paso 6: Integración con la Biblioteca Digital</Typography>
              <Typography sx={{ mb: 2 }}>
                Conectamos todo el sistema con nuestra aplicación de biblioteca digital:
              </Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                mb: 2 
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• API Backend:</strong> Procesa consultas y combina resultados de Pinecone y Neo4j
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  <strong>• Interfaz de Usuario:</strong> Permite visualizar conexiones entre documentos y conceptos
                </Typography>
                <Typography variant="body1">
                  <strong>• Recomendaciones:</strong> Sugiere documentos relacionados basados en el grafo de conocimiento
                </Typography>
              </Box>
              <Typography>
                El resultado es una biblioteca digital que no solo encuentra documentos, sino que entiende las conexiones entre ellos y puede responder preguntas complejas.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Beneficios */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AccountTreeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Beneficios para los Usuarios</Typography>
              <Typography sx={{ mb: 2 }}>
                Esta integración de Knowledge Graphs ofrece:
              </Typography>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0'
              }}>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  • Descubrimiento de conexiones no evidentes entre documentos
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  • Respuestas a preguntas complejas que requieren entender relaciones
                </Typography>
                <Typography variant="body1" sx={{ mb: 1 }}>
                  • Exploración visual de temas y conceptos relacionados
                </Typography>
                <Typography variant="body1">
                  • Recomendaciones más inteligentes basadas en relaciones semánticas
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default KnowledgeGraphIntegracion; 