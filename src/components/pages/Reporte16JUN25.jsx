import React, { useContext } from 'react';
import { Box, Typography, Paper, Stack, Chip, Grid, Divider } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PsychologyIcon from '@mui/icons-material/Psychology';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import ImageIcon from '@mui/icons-material/Image';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte16JUN25 = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
      bgcolor: darkMode === 1 ? '#121212' : 'inherit',
      minHeight: '100vh'
    }}>
      <ScrollToTop />
      <Typography 
        variant="h4" 
        component="h1" 
        gutterBottom 
        sx={{ 
          color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
          textAlign: 'center',
          mb: 4
        }}
      >
        Implementación de Modelo de Red Neuronal para Clasificación de Páginas - 16 Junio 2025
      </Typography>

      {/* Sección de Descripción General */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
            ? 'linear-gradient(90deg, #1a4731 0%, #166534 100%)' 
            : 'linear-gradient(90deg, #16a34a 0%, #22c55e 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <PsychologyIcon />
            <Typography variant="h6">Modelo de Red Neuronal para Clasificación de Páginas</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Box sx={{ mb: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <ImageIcon color="primary" />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                El Camino al Éxito: De 200 a 1000 Páginas
              </Typography>
            </Stack>
            <Box sx={{ 
              p: 2,
              ml: 4,
              bgcolor: darkMode === 1 ? '#1f2937' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #e2e8f0'
            }}>
              <Typography 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Nuestro primer intento fue con 200 páginas, pero nos encontramos con dos problemas importantes:
              </Typography>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f1f5f9',
                borderRadius: 2,
                mt: 1,
                fontFamily: 'monospace'
              }}>
                <Typography sx={{ color: darkMode === 1 ? '#4ade80' : '#16a34a' }}>
                  <b>1. Desbalanceo de Datos:</b><br/>
                  • Teníamos muy pocas páginas de cada tipo<br/>
                  • Por ejemplo: 50 páginas sin nada, 50 solo texto, etc.<br/>
                  • Esto hacía que el modelo no aprendiera bien<br/><br/>

                  <b>2. Cantidad Insuficiente:</b><br/>
                  • Investigamos y descubrimos que los grandes modelos<br/>
                  • utilizan más de 60,000 imágenes para entrenar<br/>
                  • Nuestras 200 páginas eran muy pocas
                </Typography>
              </Box>

              <Typography 
                sx={{ 
                  color: darkMode === 1 ? '#e0e0e0' : 'inherit',
                  mt: 2
                }}
              >
                La solución fue doble:
              </Typography>

              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f1f5f9',
                borderRadius: 2,
                mt: 1,
                fontFamily: 'monospace'
              }}>
                <Typography sx={{ color: darkMode === 1 ? '#93c5fd' : '#3b82f6' }}>
                  <b>1. Más Datos:</b><br/>
                  • Clasificamos 800 páginas adicionales<br/>
                  • Llegamos a un total de 1,000 páginas<br/><br/>

                  <b>2. Balanceo Inteligente:</b><br/>
                  • Usamos TensorFlow para crear "imágenes sintéticas"<br/>
                  • Estas son variaciones de las imágenes existentes<br/>
                  • Ayuda a tener más ejemplos sin necesidad de más trabajo manual<br/><br/>

                  <b>3. Modelo Optimizado:</b><br/>
                  • En lugar de crear nuestra red desde cero<br/>
                  • Usamos EfficientNetB0, un modelo probado y optimizado<br/>
                  • Especializado en clasificación de imágenes
                </Typography>
              </Box>

              <Typography 
                variant="body2" 
                sx={{ 
                  mt: 2,
                  color: darkMode === 1 ? '#b0b0b0' : 'text.secondary',
                  fontStyle: 'italic'
                }}
              >
                Este proceso de mejora continua nos llevó de un modelo con resultados mediocres a uno con una precisión del 94%, demostrando que la calidad y cantidad de datos son fundamentales para el éxito de la inteligencia artificial.
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <ImageIcon color="primary" />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Categorías de Clasificación
              </Typography>
            </Stack>
            <Box sx={{ 
              p: 2,
              ml: 4,
              bgcolor: darkMode === 1 ? '#1f2937' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #e2e8f0'
            }}>
              <Typography 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                El modelo puede clasificar las páginas en 4 categorías diferentes:
              </Typography>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f1f5f9',
                borderRadius: 2,
                mt: 1,
                fontFamily: 'monospace'
              }}>
                <Typography sx={{ color: darkMode === 1 ? '#4ade80' : '#16a34a' }}>
                  • Página sin contenido<br/>
                  • Página con texto e imagen<br/>
                  • Página solo con texto<br/>
                  • Página solo con imagen
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <CodeIcon color="primary" />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                ¿Cómo aprende el modelo?
              </Typography>
            </Stack>
            <Box sx={{ 
              p: 2,
              ml: 4,
              bgcolor: darkMode === 1 ? '#1f2937' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #e2e8f0'
            }}>
              <Typography 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                El modelo "ve" cientos de ejemplos y ajusta sus parámetros internos para distinguir entre las diferentes categorías. Utiliza una arquitectura llamada EfficientNetB0, que es muy eficiente para analizar imágenes. Además, durante el entrenamiento, el modelo se evalúa constantemente con datos que no ha visto antes (validación), para asegurarnos de que realmente está aprendiendo y no solo memorizando.
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <AutoGraphIcon color="primary" />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Resultados del Entrenamiento
              </Typography>
            </Stack>
            <Box sx={{ 
              p: 2,
              ml: 4,
              bgcolor: darkMode === 1 ? '#1f2937' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #e2e8f0'
            }}>
              <Typography 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                El modelo alcanzó un excelente rendimiento, logrando una precisión general del 94%. A continuación se muestran algunos de los resultados visuales del entrenamiento:
              </Typography>
              <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                mt: 2
              }}>
                <img src="/images/redneuronal/entrenamiento_metricas.png" alt="Gráficas de entrenamiento" style={{ maxWidth: '100%', borderRadius: 8, marginBottom: 16 }} />
                <img src="/images/redneuronal/matriz_confusion.png" alt="Matriz de confusión" style={{ maxWidth: '100%', borderRadius: 8, marginBottom: 16 }} />
              </Box>
              <Typography variant="body2" sx={{ mt: 2, color: darkMode === 1 ? '#b0b0b0' : 'text.secondary' }}>
                Las gráficas muestran cómo el modelo mejora su precisión y reduce el error con cada ciclo de aprendizaje. La matriz de confusión nos permite ver en qué categorías acierta más y dónde se pueden hacer mejoras.
              </Typography>
            </Box>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
              <CodeIcon color="primary" />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Partes Importantes del Código
              </Typography>
            </Stack>
            <Box sx={{ 
              p: 2,
              ml: 4,
              bgcolor: darkMode === 1 ? '#1f2937' : '#f8fafc',
              borderRadius: 2,
              border: darkMode === 1 ? '1px solid #374151' : '1px solid #e2e8f0'
            }}>
              <Typography 
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                El código está organizado en varias partes clave:
              </Typography>
              <Box sx={{ 
                p: 2, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f1f5f9',
                borderRadius: 2,
                mt: 1,
                fontFamily: 'monospace'
              }}>
                <Typography sx={{ color: darkMode === 1 ? '#93c5fd' : '#3b82f6' }}>
                  <b>1. Clase ClasificadorPaginasMejorado:</b><br/>
                  • Es el corazón del sistema<br/>
                  • Maneja todo el proceso de clasificación<br/>
                  • Configura el tamaño de las imágenes (224x224 píxeles)<br/>
                  • Define las 4 categorías posibles<br/><br/>

                  <b>2. optimizar_imagen(ruta_imagen):</b><br/>
                  • Prepara las imágenes para el modelo<br/>
                  • Las redimensiona al tamaño correcto<br/>
                  • Asegura que estén en formato RGB<br/>
                  • Normaliza los valores de los píxeles<br/><br/>

                  <b>3. cargar_datos():</b><br/>
                  • Lee el archivo Excel con las etiquetas<br/>
                  • Procesa cada imagen y su categoría<br/>
                  • Crea los arrays de entrenamiento<br/>
                  • Muestra estadísticas de las clases<br/><br/>

                  <b>4. balancear_datos(X, y):</b><br/>
                  • Asegura que todas las categorías tengan suficientes ejemplos<br/>
                  • Crea nuevas imágenes variando las existentes<br/>
                  • Mejora el aprendizaje del modelo<br/><br/>

                  <b>5. crear_modelo_mejorado(num_clases):</b><br/>
                  • Construye la red neuronal<br/>
                  • Usa EfficientNetB0 como base<br/>
                  • Agrega capas para clasificación<br/>
                  • Configura el aprendizaje<br/><br/>

                  <b>6. entrenar_modelo(X, y):</b><br/>
                  • Entrena el modelo con los datos<br/>
                  • Monitorea el progreso<br/>
                  • Guarda el mejor modelo<br/>
                  • Genera gráficas de rendimiento<br/><br/>

                  <b>7. predecir_imagen(ruta_imagen):</b><br/>
                  • Analiza nuevas imágenes<br/>
                  • Devuelve la categoría y la confianza<br/>
                  • Usa el modelo entrenado
                </Typography>
              </Box>
              <Typography 
                variant="body2" 
                sx={{ 
                  mt: 2,
                  color: darkMode === 1 ? '#b0b0b0' : 'text.secondary',
                  fontStyle: 'italic'
                }}
              >
                Cada parte del código trabaja en conjunto para crear un sistema completo de clasificación de imágenes, desde la preparación de los datos hasta la predicción final.
              </Typography>
            </Box>
          </Box>

          <Box sx={{ 
            p: 3, 
            bgcolor: darkMode === 1 ? '#064e3b' : '#ecfdf5',
            borderRadius: 2,
            mt: 3,
            border: darkMode === 1 ? '1px solid #10b981' : '1px solid #059669',
          }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
              <CheckCircleIcon sx={{ color: darkMode === 1 ? '#4ade80' : '#16a34a', fontSize: 28 }} />
              <Typography 
                variant="h6"
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Beneficios Implementados
              </Typography>
            </Stack>
            
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit', ml: 4 }}
            >
              • Automatización del proceso de clasificación de páginas<br/>
              • Reducción significativa del tiempo de procesamiento<br/>
              • Alta precisión en la identificación de contenido<br/>
              • Sistema escalable para grandes volúmenes de documentos
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
              <Chip 
                label="Modelo implementado exitosamente ✓" 
                color="success"
                size="medium"
                sx={{ 
                  fontSize: '1rem', 
                  py: 2.5,
                  px: 1
                }} 
              />
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte16JUN25;
