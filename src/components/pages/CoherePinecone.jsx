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
import ApiIcon from '@mui/icons-material/Api';
import StorageIcon from '@mui/icons-material/Storage';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const CoherePinecone = () => {
  const [open, setOpen] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  const steps = [
    {
      title: "Integración Cohere | Pinecone (Nivel código)",
      content: [
        "Paso 1: Se conecta a Pinecone (como abrir la puerta de la biblioteca)",
        "Paso 2: Crea un espacio principal (índice) si no existe, como crear una nueva biblioteca",
        "Paso 3: Organiza diferentes secciones dentro de esta biblioteca:",
        "  • DOCS: Para documentos generales",
        "  • Book: Para libros",
        "  • Literature: Para literatura",
        "  • Article: Para artículos",
        "  • Book Chapter: Para capítulos de libros",
        "  • Dataset: Para conjuntos de datos",
        "  • Learning Object: Para materiales educativos",
        "Paso 4: Verifica si estas secciones ya existen y permite:",
        "  • Ver cuántos elementos hay en cada sección",
        "  • Limpiar una sección si es necesario",
        "  • Crear nuevas secciones automáticamente",
        "",
        "Es como tener un bibliotecario digital que mantiene todo organizado y te dice exactamente dónde está cada cosa."
      ]
    }
  ];

  const codeExample = `from pinecone import Pinecone, ServerlessSpec
import time

def crear_y_verificar_namespaces(index_name, namespaces):
    """
    Crea y verifica namespaces en un índice de Pinecone.
    
    Args:
        index_name (str): Nombre del índice
        namespaces (list): Lista de nombres de namespaces a crear
    """
    # Inicializar Pinecone
    pinecone_api_key = "pcsk_"
    pc = Pinecone(api_key=pinecone_api_key)

    # Verificar si el índice existe, si no, crearlo
    try:
        # Intentar obtener el índice
        index = pc.Index(index_name)
        print(f"Índice '{index_name}' encontrado.")
    except Exception as e:
        print(f"El índice '{index_name}' no existe. Creándolo...")
        try:
            pc.create_index(
                name=index_name,
                dimension=1024,
                metric="cosine",
                spec=ServerlessSpec(
                    cloud="aws",
                    region="us-east-1"
                )
            )
            print(f"Índice '{index_name}' creado exitosamente.")
            time.sleep(20)  # Esperar a que el índice esté listo
            index = pc.Index(index_name)
        except Exception as e:
            print(f"Error al crear el índice: {e}")
            return

    # Verificar los namespaces existentes
    try:
        stats = index.describe_index_stats()
        existing_namespaces = stats.namespaces
        print("\\nNamespaces existentes:", list(existing_namespaces.keys()))
    except Exception as e:
        print(f"Error al obtener estadísticas del índice: {e}")
        existing_namespaces = {}

    # Procesar cada namespace
    for namespace in namespaces:
        try:
            if namespace in existing_namespaces:
                print(f"\\nNamespace '{namespace}' ya existe.")
                
                # Preguntar si se desea limpiar el namespace existente
                respuesta = input(f"¿Desea limpiar el namespace '{namespace}'? (s/n): ").lower()
                if respuesta == 's':
                    try:
                        index.delete(namespace=namespace, delete_all=True)
                        print(f"Namespace '{namespace}' limpiado exitosamente.")
                        time.sleep(5)
                    except Exception as e:
                        print(f"Error al limpiar el namespace '{namespace}': {e}")
            else:
                print(f"\\nNamespace '{namespace}' será creado automáticamente cuando se inserten vectores.")
                
            # Verificar el estado actual del namespace
            stats = index.describe_index_stats()
            vector_count = stats.namespaces.get(namespace, {}).get('vector_count', 0)
            print(f"Vectores en namespace '{namespace}': {vector_count}")
            
        except Exception as e:
            print(f"Error al procesar namespace '{namespace}': {e}")

    print("\\nProceso de gestión de namespaces completado.")

if __name__ == "__main__":
    # Definir el nombre del índice
    index_name = "barpe-art-anthropic"
    
    # Lista de namespaces a crear/verificar
    namespaces_a_crear = [
        "DOCS",
        "Book",
        "Literature",
        "Article",
        "Book Chaper",
        "Dataset",
        "Learning Object"
    ]
    
    # Ejecutar la función principal
    crear_y_verificar_namespaces(index_name, namespaces_a_crear)`;

  const codeExplanation = "Este código realiza las siguientes funciones:\n" +
    "- Inicializa una conexión con Pinecone\n" +
    "- Crea un índice si no existe\n" +
    "- Verifica y gestiona namespaces existentes\n" +
    "- Permite limpiar namespaces existentes\n" +
    "- Muestra estadísticas de vectores por namespace";

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Integración Cohere | Pinecone
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Header con gradiente */}
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',  
          color: 'white' }}>
          <Stack direction="row" spacing={1}>
            <Chip label="Cohere" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
            <Chip label="Pinecone" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
          </Stack>
        </Box>

        {steps.map((step, index) => (
          <Box key={index} sx={{ p: 3 }}>
            <Stack direction="row" alignItems="flex-start" spacing={2}>
              {index === 0 ? (
                <ApiIcon sx={{ color: '#4070F4' }} />
              ) : index === 1 ? (
                <StorageIcon sx={{ color: '#4070F4' }} />
              ) : (
                <IntegrationInstructionsIcon sx={{ color: '#4070F4' }} />
              )}
              <Box>
                <Typography variant="h6" gutterBottom>{step.title}</Typography>
                <Stack spacing={1}>
                  {step.content.map((item, i) => (
                    <Typography key={i} sx={{ 
                      whiteSpace: 'pre-wrap',
                      ml: item.startsWith('  •') ? 2 : 0 
                    }}>
                      {item}
                    </Typography>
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
                Código de Ejemplo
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

export default CoherePinecone; 