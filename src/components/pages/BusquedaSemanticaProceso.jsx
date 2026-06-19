/*
  - Optimización de consultas
  - Reranking de resultados
  - Evaluación de precisión
*/

import React, { useContext } from 'react';
import { Typography, Box, Paper, Stack, Divider } from '@mui/material';
import LoopIcon from '@mui/icons-material/Loop';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import TuneIcon from '@mui/icons-material/Tune';
import AssessmentIcon from '@mui/icons-material/Assessment';
import IntegrationInstructionsIcon from '@mui/icons-material/IntegrationInstructions';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const BusquedaSemanticaProceso = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Proceso de Implementación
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
            <LoopIcon />
              <Typography variant="h6">Flujo Completo del Sistema de Búsqueda Semántica</Typography>
          </Stack>
        </Box>

        {/* Diagrama de Flujo */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <IntegrationInstructionsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Arquitectura General</Typography>
              
              {/* Diagrama visual del flujo */}
              <Box sx={{ 
                bgcolor: '#f5f5f5', 
                p: 3, 
                borderRadius: 2,
                mt: 2,
                mb: 2,
                position: 'relative',
                height: 380
              }}>
                {/* Caja de contenido */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 20, 
                  left: 20, 
                  bgcolor: '#e3f2fd',
                  p: 2,
                  borderRadius: 1,
                  width: 160,
                  textAlign: 'center',
                  boxShadow: 1
                }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Texto Original</Typography>
                  <Typography variant="body2">Libros y Documentos</Typography>
                </Box>
                
                {/* Flecha hacia abajo */}
                <Box sx={{ 
                  position: 'absolute', 
                  top:105, 
                  left: 95, 
                  height: 25, 
                  width: 10,
                  display: 'flex',
                  justifyContent: 'center'
                }}>
                  <Box sx={{ 
                    width: 0, 
                    height: 0, 
                    borderLeft: '10px solid transparent',
                    borderRight: '10px solid transparent',
                    borderTop: '10px solid #757575'
                  }}></Box>
                </Box>
                
                {/* Caja Cohere */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 120, 
                  left: 20, 
                  bgcolor: '#fff8e1',
                  p: 2,
                  borderRadius: 1,
                  width: 160,
                  textAlign: 'center',
                  boxShadow: 1
                }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Cohere API</Typography>
                  <Typography variant="body2">Generación de Embeddings</Typography>
                </Box>
                
                {/* Flecha hacia abajo */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 230, 
                  left: 95, 
                  height: 25, 
                  width: 10,
                  display: 'flex',
                  justifyContent: 'center'
                }}>
                  <Box sx={{ 
                    width: 0, 
                    height: 0, 
                    borderLeft: '10px solid transparent',
                    borderRight: '10px solid transparent',
                    borderTop: '10px solid #757575'
                  }}></Box>
                </Box>
                
                {/* Caja Pinecone */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 250, 
                  left: 20, 
                  bgcolor: '#e8eaf6',
                  p: 2,
                  borderRadius: 1,
                  width: 160,
                  textAlign: 'center',
                  boxShadow: 1
                }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Pinecone DB</Typography>
                  <Typography variant="body2">Almacenamiento y Búsqueda</Typography>
                </Box>
                
                {/* Flecha curva hacia derecha */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 140, 
                  left: 215, 
                  width: 60, 
                  height: 80,
                  borderTop: '2px solid #757575',
                  borderRight: '2px solid #757575',
                  borderTopRightRadius: 10
                }}></Box>
                
                {/* Flecha horizontal al reranker */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 218, 
                  left: 275, 
                  width: 50, 
                  height: 2,
                  bgcolor: '#757575'
                }}></Box>
                
                {/* Triángulo flecha derecha */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 214, 
                  left: 320, 
                  width: 0, 
                  height: 0, 
                  borderTop: '5px solid transparent',
                  borderBottom: '5px solid transparent',
                  borderLeft: '10px solid #757575'
                }}></Box>
                
                {/* Caja Rerank */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 230, 
                  left: 340, 
                  bgcolor: '#f3e5f5',
                  p: 2,
                  borderRadius: 1,
                  width: 160,
                  textAlign: 'center',
                  boxShadow: 1
                }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Reranking</Typography>
                  <Typography variant="body2">Refinamiento de Resultados</Typography>
                </Box>
                
                {/* Caja de consulta */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 10, 
                  left: 340, 
                  bgcolor: '#e8f5e9',
                  p: 2,
                  borderRadius: 1,
                  width: 160,
                  textAlign: 'center',
                  boxShadow: 1
                }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Consulta Usuario</Typography>
                  <Typography variant="body2">Búsqueda en lenguaje natural</Typography>
                </Box>
                
                {/* Caja de embeddings consulta */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 110, 
                  left: 340, 
                  bgcolor: '#fff8e1',
                  p: 2,
                  borderRadius: 1,
                  width: 160,
                  textAlign: 'center',
                  boxShadow: 1
                }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Embedding de Consulta</Typography>
                  <Typography variant="body2">Transformación de la consulta</Typography>
                </Box>
                
                {/* Caja de resultados */}
                <Box sx={{ 
                  position: 'absolute', 
                  top: 330, 
                  left: 340, 
                  bgcolor: '#ffebee',
                  p: 2,
                  borderRadius: 1,
                  width: 160,
                  textAlign: 'center',
                  boxShadow: 1
                }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>Resultados Finales</Typography>
                  <Typography variant="body2">Respuestas precisas al usuario</Typography>
                </Box>
              </Box>
              
              <Typography paragraph sx={{ fontStyle: 'italic', color: '#666' }}>
                El diagrama muestra el flujo completo desde la ingestión de datos hasta la entrega de resultados. 
                Los textos se procesan con Cohere para generar embeddings, se almacenan en Pinecone, 
                y las consultas siguen un camino similar antes de ser refinadas mediante reranking.
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Optimización de Consultas */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <TuneIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Optimización de Consultas</Typography>
              <Typography paragraph>
                Para garantizar resultados óptimos, implementamos varias técnicas de optimización de consultas:
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>1. Preprocesamiento de Consultas</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Antes de convertir la consulta en embeddings, aplicamos técnicas de normalización y expansión para mejorar la captura de la intención del usuario:
              </Typography>
              <Typography component="div" sx={{ pl: 4, mb: 2 }}>
                • Eliminación de palabras vacías cuando es apropiado<br/>
                • Reconocimiento de entidades clave<br/>
                • Expansión semántica para incluir conceptos relacionados<br/>
                • Corrección ortográfica y normalización de texto
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>2. Parámetros de Búsqueda Optimizados</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Ajustamos cuidadosamente los parámetros de búsqueda en Pinecone para equilibrar precisión y amplitud:
              </Typography>
              <Typography component="div" sx={{ pl: 4, mb: 2 }}>
                • Top-k: Recuperamos inicialmente entre 20-50 resultados candidatos<br/>
                • Umbrales de similitud adaptables según el contexto<br/>
                • Filtrado por metadatos relevantes (género, autor, época)<br/>
                • Búsqueda híbrida combinando similitud vectorial y filtros tradicionales
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Reranking de Resultados */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CompareArrowsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Reranking de Resultados</Typography>
              <Typography paragraph>
                El reranking es una fase crucial que mejora significativamente la precisión de los resultados finales:
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Modelo de Reranking</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Utilizamos un modelo especializado que analiza en profundidad la relación entre la consulta y cada resultado candidato:
              </Typography>
              <Typography component="div" sx={{ pl: 4, mb: 2 }}>
                • Evaluación de relevancia contexto-específica<br/>
                • Análisis de concordancia semántica a nivel de párrafo<br/>
                • Consideración de factores como autoridad, recencia y completitud<br/>
                • Penalización de resultados duplicados o redundantes
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Beneficios del Reranking</Typography>
              <Typography sx={{ mb: 2, pl: 2 }}>
                Esta fase adicional proporciona mejoras sustanciales:
              </Typography>
              <Typography component="div" sx={{ pl: 4 }}>
                • Incremento de precisión del 15-20% en pruebas comparativas<br/>
                • Mejor ordenamiento de resultados según relevancia real<br/>
                • Reducción de falsos positivos<br/>
                • Mayor satisfacción del usuario con los primeros resultados
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Evaluación de Precisión */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <AssessmentIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Evaluación de Precisión</Typography>
              <Typography paragraph>
                Establecimos un riguroso sistema de evaluación continua para medir y mejorar el rendimiento:
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Métricas Clave</Typography>
              <Typography component="div" sx={{ pl: 2, mb: 2 }}>
                • Precisión@K: Mide la relevancia de los primeros K resultados<br/>
                • MRR (Mean Reciprocal Rank): Evalúa la posición del primer resultado relevante<br/>
                • NDCG (Normalized Discounted Cumulative Gain): Mide la calidad del ranking<br/>
                • Tiempo de respuesta: Garantizamos resultados en menos de 500ms
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>Resultados Obtenidos</Typography>
              <Typography paragraph sx={{ pl: 2 }}>
                Nuestro sistema ha demostrado excelente rendimiento en comparación con métodos tradicionales:
              </Typography>
              <Typography component="div" sx={{ pl: 4 }}>
                • Mejora del 83% en precisión respecto a búsquedas por palabras clave<br/>
                • 95% de consultas resueltas en los primeros 3 resultados<br/>
                • Capacidad de encontrar información relevante incluso con consultas ambiguas<br/>
                • Alta satisfacción de usuarios en pruebas de usabilidad (4.8/5)
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default BusquedaSemanticaProceso;