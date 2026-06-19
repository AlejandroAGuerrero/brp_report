import React, { useState, useContext } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack, 
  IconButton, 
  Modal,
  Button,
  Chip,
  Divider
} from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BugReportIcon from '@mui/icons-material/BugReport';
import BuildIcon from '@mui/icons-material/Build';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const ProblemasCoherePinecone = () => {
  const [open, setOpen] = useState(false);
  const { darkMode } = useContext(ThemeContext);

  const sections = [
    {
      title: "Resumen de problemas y soluciones en el sistema de búsqueda vectorial",
      icon: <AssessmentIcon />,
      content: [
        "Este documento presenta los principales desafíos encontrados en nuestro sistema de búsqueda vectorial y las soluciones implementadas para mejorar la relevancia y calidad de los resultados."
      ]
    },
    {
      title: "Problemas identificados",
      icon: <BugReportIcon />,
      content: [
        "• Resultados irrelevantes con alta puntuación: El sistema estaba devolviendo resultados con textos como \"La imagen proporcionada no contiene texto legible\" con puntuaciones más altas que resultados contextualmente relevantes.",
        "• Filtrado insuficiente: No se estaban filtrando adecuadamente los resultados que no contenían información útil.",
        "• Errores con el modelo de reranking: Los intentos de usar modelos específicos de reranking de Cohere (rerank-multilingual-v2.0 y rerank-english-v2.0) generaban errores 404 porque estos modelos no estaban disponibles en la cuenta."
      ]
    },
    {
      title: "Soluciones implementadas",
      icon: <BuildIcon />,
      content: [
        "1. Filtrado mejorado de resultados irrelevantes:",
        "   • Se implementó un filtrado más agresivo que elimina resultados con frases como \"no contiene texto\", \"sin texto\", \"texto ilegible\", etc.",
        "   • Se añadió un filtro para textos muy cortos (menos de 10 caracteres).",
        "",
        "2. Aumento del número de resultados iniciales:",
        "   • Se multiplicó por 10 el número de resultados solicitados inicialmente para compensar los que serán filtrados.",
        "   • Esto asegura que después del filtrado aún tengamos suficientes resultados relevantes.",
        "",
        "3. Desactivación temporal del reranking:",
        "   • Se desactivó el reranking semántico que causaba errores.",
        "   • Se dejó el código preparado para futuros intentos con diferentes modelos.",
        "",
        "4. Ordenamiento consistente:",
        "   • Se aseguró que los resultados siempre se ordenen por puntuación después del filtrado.",
        "   • Se implementó la limpieza de campos temporales utilizados durante el procesamiento.",
        "",
        "5. Procesamiento unificado para búsquedas en múltiples namespaces:",
        "   • Se mejoró el método para buscar en todos los namespaces, recolectando todos los resultados primero y luego aplicando el filtrado y ordenamiento."
      ]
    },
    {
      title: "Resultado final",
      icon: <CheckCircleIcon />,
      content: [
        "El sistema ahora filtra correctamente los resultados irrelevantes y devuelve resultados más contextuales y relevantes para las consultas de los usuarios, sin generar errores. La estructura del código permite activar fácilmente el reranking en el futuro si se obtiene acceso a los modelos adecuados."
      ]
    }
  ];

  const codeExample = `# Función mejorada para filtrar resultados irrelevantes
def filter_irrelevant_results(results, query):
    filtered_results = []
    
    # Frases que indican resultados irrelevantes
    irrelevant_phrases = [
        "no contiene texto",
        "sin texto",
        "texto ilegible",
        "no hay texto",
        "imagen no contiene",
        "no se puede leer",
        "no es legible"
    ]
    
    for result in results:
        # Obtener el texto del resultado
        text = result.get('metadata', {}).get('text', '')
        
        # Verificar si el texto es demasiado corto
        if len(text) < 10:
            continue
            
        # Verificar si contiene frases irrelevantes
        should_skip = False
        for phrase in irrelevant_phrases:
            if phrase in text.lower():
                should_skip = True
                break
                
        if not should_skip:
            filtered_results.append(result)
    
    # Ordenar por puntuación
    filtered_results.sort(key=lambda x: x.get('score', 0), reverse=True)
    
    return filtered_results

# Función principal de búsqueda con mejoras
async def search_all_namespaces(query, top_k=5):
    # Multiplicamos por 10 para compensar los resultados que serán filtrados
    initial_top_k = top_k * 10
    
    # Obtener resultados de todos los namespaces
    all_results = []
    
    for namespace in NAMESPACES:
        try:
            # Búsqueda en Pinecone
            results = index.query(
                namespace=namespace,
                vector=embeddings,
                top_k=initial_top_k,
                include_metadata=True
            )
            
            # Procesar y añadir a resultados totales
            for match in results.get('matches', []):
                match['namespace'] = namespace
                all_results.append(match)
                
        except Exception as e:
            print(f"Error al buscar en namespace {namespace}: {e}")
    
    # Filtrar resultados irrelevantes
    filtered_results = filter_irrelevant_results(all_results, query)
    
    # Limitar al número solicitado
    return filtered_results[:top_k]`;

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Issues y Soluciones en Búsqueda Semántica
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
            <Chip label="Reranking" sx={{ bgcolor: '#FFF3E8', color: '#7F5A1A' }} />
          </Stack>
        </Box>

        {sections.map((section, index) => (
          <React.Fragment key={index}>
            <Box sx={{ p: 3 }}>
              <Stack direction="row" alignItems="flex-start" spacing={2}>
                <Box sx={{ color: '#4070F4', mt: 0.5 }}>
                  {section.icon}
                </Box>
                <Box>
                  <Typography variant="h6" gutterBottom>{section.title}</Typography>
                  <Stack spacing={1}>
                    {section.content.map((item, i) => (
                      <Typography key={i} sx={{ 
                        whiteSpace: 'pre-wrap',
                        ml: item.startsWith('•') ? 1 : 
                           item.startsWith('   •') ? 3 : 
                           item.startsWith('1.') || item.startsWith('2.') || 
                           item.startsWith('3.') || item.startsWith('4.') || 
                           item.startsWith('5.') ? 1 : 0
                      }}>
                        {item}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </Box>
            {index < sections.length - 1 && <Divider />}
          </React.Fragment>
        ))}

        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CodeIcon sx={{ color: '#4070F4', mt: 0.5 }} />
            <Box>
              <Typography variant="h6" gutterBottom>
                Código de Ejemplo
                <IconButton onClick={() => setOpen(true)} color="primary" size="small" sx={{ ml: 1 }}>
                  <CodeIcon />
                </IconButton>
              </Typography>
              <Typography>
                Haz clic en el icono para ver el código de implementación de las soluciones.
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
            Implementación de Filtrado y Búsqueda Mejorada
          </Typography>
          <Typography paragraph>
            Este código muestra la implementación de las soluciones para mejorar la relevancia de los resultados:
            <ul>
              <li>Filtrado de resultados irrelevantes basado en frases específicas</li>
              <li>Aumento del número inicial de resultados para compensar el filtrado</li>
              <li>Procesamiento unificado para búsquedas en múltiples namespaces</li>
              <li>Ordenamiento consistente por puntuación</li>
            </ul>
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

export default ProblemasCoherePinecone; 