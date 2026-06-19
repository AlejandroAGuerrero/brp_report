import React, { useState, useContext } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack, 
  IconButton, 
  Modal,
  Button,
  Chip
} from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import StorageIcon from '@mui/icons-material/Storage';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import DataObjectIcon from '@mui/icons-material/DataObject';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const VectorMetadata = () => {
  const { darkMode } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);

  const steps = [
    {
      title: "Proceso de Vectorización",
      content: [
        "1. Obtención de textos desde la API por páginas",
        "2. Generación de embeddings con Cohere",
        "3. Inserción de vectores en Pinecone",
        "4. Organización por namespaces según género"
      ]
    },
    {
      title: "Gestión de Metadatos",
      content: [
        "1. Almacenamiento de información del libro",
        "2. Registro de autor y detalles de página",
        "3. Control de procesamiento por libro",
        "4. Actualización de estado en la base de datos"
      ]
    }
  ];

  const codeExplanation = "Este código implementa las siguientes funcionalidades:\n" +
    "- Conexión con API local para obtener textos de libros\n" +
    "- Generación de embeddings usando Cohere\n" +
    "- Inserción de vectores en Pinecone con metadatos\n" +
    "- Gestión automática de namespaces por género\n" +
    "- Control de procesamiento y actualización de estado\n" +
    "- Manejo de errores y reintentos";

  const codeExample = `import requests
import cohere
from pinecone import Pinecone
import time
from datetime import datetime

class VectorInserter:
    def __init__(self, pinecone_api_key, cohere_api_key, index_name):
        self.pc = Pinecone(api_key=pinecone_api_key)
        self.co = cohere.Client(cohere_api_key)
        self.index = self.pc.Index(index_name)
        self.namespaces = ["DOCS", "Book", "Literature", "Article", "Book Chapter", "Dataset", "Learning Object"]
        self.current_namespace_index = 0
        self.last_book_id = None

    def get_next_namespace(self, book_id):
        """
        Cambia el namespace cuando detecta un nuevo libro
        """
        if book_id != self.last_book_id:
            self.current_namespace_index = (self.current_namespace_index + 1) % len(self.namespaces)
            self.last_book_id = book_id
        return self.namespaces[self.current_namespace_index]

    def insertar_vectores_desde_api(self):
        """
        Obtiene datos de la API e inserta los vectores usando el texto completo
        """
        try:
            response = requests.get("http://localhost:3008/api/books-data")
            data = response.json()
            
            if not data["success"]:
                print("Error al obtener datos de la API")
                return

            for i, item in enumerate(data["data"]):
                namespace = self.get_next_namespace(item["id_libro"])
                
                if item["texto_ocr"] is None:
                    print(f"Saltando libro {item['id_libro']} porque no tiene texto")
                    continue
                
                print(f"\nProcesando libro {item['id_libro']}: {item['titulo']}")
                print(f"Usando namespace: {namespace}")
                
                # Generar embedding para el texto completo
                embedding = self.co.embed(
                    texts=[item["texto_ocr"]],
                    model="embed-multilingual-v3.0",
                    input_type="search_document"
                ).embeddings[0]

                # Preparar metadatos
                metadata = {
                    "id_libro": item["id_libro"],
                    "filename": item["titulo"],
                    "autor": item["autor"],
                    "numero_pagina": item["numero_pagina"],
                    "text": item["texto_ocr"],
                    "Nombre del Libro": item["titulo"],
                    "insertion_date": datetime.now().isoformat()
                }

                # Insertar vector
                vector_id = f"{item['id_libro']}-{item['numero_pagina']}"
                vector = [(vector_id, embedding, metadata)]
                
                try:
                    self.index.upsert(vectors=vector, namespace=namespace)
                    print(f"Vector {vector_id} insertado en namespace '{namespace}'")
                    
                    # Enviar solicitud PUT a la API
                    update_url = f"http://localhost:3008/api/update-cohere-processed/{item['id_libro']}/{item['numero_pagina']}"
                    put_response = requests.put(update_url)
                    if put_response.status_code == 200:
                        print(f"Actualización exitosa para libro {item['id_libro']} página {item['numero_pagina']}")
                    else:
                        print(f"Error al actualizar libro {item['id_libro']} página {item['numero_pagina']}: {put_response.status_code}")
                    
                    time.sleep(0.5)  # Pausa entre inserciones
                except Exception as e:
                    print(f"Error al insertar vector {vector_id}: {e}")

        except Exception as e:
            print(f"Error al procesar los datos: {e}")

def main():
    # Configuración
    PINECONE_API_KEY = ""
    COHERE_API_KEY = ""
    INDEX_NAME = "barpe-art"

    # Inicializar el insertor
    insertor = VectorInserter(PINECONE_API_KEY, COHERE_API_KEY, INDEX_NAME)
    
    # Insertar vectores desde la API
    insertor.insertar_vectores_desde_api()

if __name__ == "__main__":
    main()`; // Aquí va el código Python que proporcionaste

  const processExplanation = [
    {
      title: "¿Qué hace este sistema?",
      content: [
        "Este sistema ayuda a organizar y buscar información de libros de manera inteligente, similar a cómo una biblioteca organiza sus libros, pero de forma digital y más avanzada."
      ]
    },
    {
      title: "Paso 1: Recolección de Información",
      content: [
        "• Obtiene el contenido de libros desde una base de datos",
        "• Organiza la información página por página",
        "• Guarda detalles importantes como el título, autor, número de página, genero y texto completo"
      ]
    },
    {
      title: "Paso 2: Procesamiento Inteligente",
      content: [
        "• Convierte el texto en un formato especial que las computadoras entienden mejor",
        "• Utiliza una herramienta llamada Cohere que ayuda a entender el significado del texto",
        "• Crea un embedding para cada página del libro"
      ]
    },
    {
      title: "Paso 3: Organización y Almacenamiento",
      content: [
        "• Guarda toda la información en una base de datos especial (Pinecone)",
        "• Organiza los libros por categorías (literature, article, book, etc.)",
        "• Insertar el embedding (vector) en el namespace de la categoría del libro",
        "• Mantiene un registro de qué páginas ya han sido procesadas"
      ]
    },
    {
      title: "¿Para qué sirve?",
      content: [
        "• Permite buscar información en los libros de forma más inteligente",
        "• Ayuda a encontrar contenido similar entre diferentes libros",
        "• Facilita la organización de grandes cantidades de información"
      ]
    }
  ];

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Vectorización y Metadatos
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" spacing={1}>
            <Chip label="Vectorización" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
            <Chip label="Metadatos" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
            <Chip label="Cohere" sx={{ bgcolor: '#e6ee9c', color: '#7F1A1A' }} />
            <Chip label="Pinecone" sx={{ bgcolor: '#82b1ff', color: '#7F1A1A' }} />
            <Chip label="Python" sx={{ bgcolor: '#e6ee9c', color: '#7F1A1A' }} />
            <Chip label="Cursor" sx={{ bgcolor: '#ffab91  ', color: '#7F1A1A' }} />
          </Stack>
        </Box>

        {processExplanation.map((step, index) => (
          <Box key={index} sx={{ p: 3, borderBottom: '1px solid #eee' }}>
            <Stack direction="row" alignItems="flex-start" spacing={2}>
              {index === 0 ? (
                <DataObjectIcon sx={{ color: '#4070F4' }} />
              ) : index === processExplanation.length - 1 ? (
                <StorageIcon sx={{ color: '#4070F4' }} />
              ) : (
                <IntegrationInstructionsIcon sx={{ color: '#4070F4' }} />
              )}
              <Box>
                <Typography variant="h6" gutterBottom sx={{ color: '#2c3e50' }}>
                  {step.title}
                </Typography>
                <Stack spacing={1}>
                  {step.content.map((item, i) => (
                    <Typography key={i} sx={{ color: '#555' }}>{item}</Typography>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Box>
        ))}

        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <IntegrationInstructionsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>
                Ver Código de Implementación
                <IconButton onClick={() => setOpen(true)} color="primary" size="small" sx={{ ml: 1 }}>
                  <CodeIcon />
                </IconButton>
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Paper sx={{ p: 3, maxWidth: '80vw', maxHeight: '80vh', overflow: 'auto' }}>
          <Typography variant="h6" gutterBottom>
            Explicación del Código
          </Typography>
          <Typography paragraph>
            {codeExplanation}
          </Typography>
          <SyntaxHighlighter language="python" style={atomDark}>
            {codeExample}
          </SyntaxHighlighter>
          <Button 
            variant="contained" 
            onClick={() => setOpen(false)}
            sx={{ mt: 2 }}
          >
            Cerrar
          </Button>
        </Paper>
      </Modal>
    </Box>
  );
};

export default VectorMetadata; 