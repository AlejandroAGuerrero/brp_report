import React, { useEffect } from 'react';
import { Typography, Box, Paper, Stack, Modal, Button, Link, TableContainer, Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
import QuizIcon from '@mui/icons-material/Quiz';
import PlaylistAddCheckCircleIcon from '@mui/icons-material/PlaylistAddCheckCircle';

const Gemini = () => {
    const [openModal1, setOpenModal1] = React.useState(false);
    const [openModal2, setOpenModal2] = React.useState(false);
    const [openModal3, setOpenModal3] = React.useState(false);
    const [openModal4, setOpenModal4] = React.useState(false);

    useEffect(() => {
        // Función para resetear el scroll
        const resetScroll = () => {
            const mainElement = document.querySelector('main');
            if (mainElement) {
                mainElement.scrollTop = 0;
            }
        };

        // Intentar varias veces en caso de que el DOM no esté listo
        resetScroll();
        
        // Intentar nuevamente después de un breve retraso
        setTimeout(resetScroll, 0);
        setTimeout(resetScroll, 100);
        
        // También intentar después de que las imágenes se carguen
        window.addEventListener('load', resetScroll);
        
        return () => {
            window.removeEventListener('load', resetScroll);
        };
    }, []);

    const modalStyle = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) scale(0.7)',
        width: '80%',
        maxWidth: 600,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: 2,
        maxHeight: '90vh',
        overflow: 'auto',
        opacity: 0,
        transition: 'transform 0.3s ease-out, opacity 0.3s ease-out',
        '&.active': {
            transform: 'translate(-50%, -50%) scale(1)',
            opacity: 1
        }
    };

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Análisis Comparativo de GeminiAI
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>

        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box>
              <Typography variant="h6">Evaluación y Resultados Comparativos</Typography>
              <Typography variant="subtitle2">Modelos Gemini 1.5 vs 2.0</Typography>
            </Box>
          </Stack>
        </Box>

        {/* Metodología */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <QuizIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Metodología de Pruebas</Typography>
              <Typography paragraph>
                Se realizó una evaluación exhaustiva de la API de Gemini utilizando Google AI Studio. El proceso de prueba consistió en el análisis de 10 imágenes de libros históricos, evaluando las capacidades del modelo en tres aspectos fundamentales:
              </Typography>
              <ul style={{ paddingLeft: '20px' }}>
                <li>Transcripción precisa de texto</li>
                <li>Identificación de elementos visuales</li>
                <li>Descripción detallada de imágenes</li>
              </ul>
            </Box>
          </Stack>
        </Box>

        {/* Antes de OpenAI */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <QuizIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom></Typography>
              <Typography paragraph>
                Para poder realizar las pruebas de con la API de Gemini se creó la cuenta en el sistio Googlo AI Studio, posteriormente se generó la API KEY y se procedió a realizar las pruebas.

                Estas consisten en adjuntar 10 imagenes de libros, y el modelo se encargaria de realizar las tareas de los modelos de OpenAI que se estan utilizando en BARPE.

                Se utilizarón los siguientes prompts:
              </Typography>
                
                 {/* Botones para abrir modales */}
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <Button variant="contained" onClick={() => setOpenModal1(true)}>
            Ver Prompt 1
          </Button>
          <Button variant="contained" onClick={() => setOpenModal2(true)}>
            Ver Prompt 2
          </Button>
          <Button variant="contained" onClick={() => setOpenModal3(true)}>
            Ver Prompt 3
          </Button>
        </Stack>

        {/* Modal 1 */}
        <Modal
          open={openModal1}
          onClose={() => setOpenModal1(false)}
          closeAfterTransition
        >
          <Box sx={{
            ...modalStyle,
            ...(openModal1 && {
              '&.MuiBox-root': { 
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 1
              }
            })
          }}>
            <Typography variant="h5" gutterBottom sx={{ color: '#4070F4', mb: 3 }}>
              Prompt de Transcripción
            </Typography>
            <Typography sx={{ mb: 2, fontWeight: 'medium' }}>
              Tienes la tarea de transcribir manualmente el texto de la página que se va a adjuntar. 
              Sigue estas instrucciones para asegurar una transcripción completa y precisa:
            </Typography>

            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ color: '#4070F4', mb: 1 }}>1. Estructura del texto:</Typography>
              <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                <li>Transcribe todos los párrafos sin omitir ninguno, ya que cada uno es muy importante.</li>
                <li>Divide el texto en párrafos bien estructurados para mejorar la legibilidad.</li>
                <li>Asegúrate de que las palabras estén completas, sin guiones divisorios.</li>
              </ul>
              <Typography sx={{ mt: 1, fontStyle: 'italic', bgcolor: '#f5f5f5', p: 1, borderRadius: 1 }}>
                Ejemplo: Si el texto muestra 'Juven-\ncio' o 'Juven-cio', transcribe como 'Juvencio'.
              </Typography>
            </Box>

            {/* Continuar con el mismo formato para las demás secciones */}
          </Box>
        </Modal>

        {/* Modal 2 */}
        <Modal
          open={openModal2}
          onClose={() => setOpenModal2(false)}
          closeAfterTransition
        >
          <Box sx={{
            ...modalStyle,
            ...(openModal2 && {
              '&.MuiBox-root': {
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 1
              }
            })
          }}>
            <Typography variant="h5" gutterBottom sx={{ color: '#4070F4', mb: 3 }}>
              Prompt de Identificación de Imágenes
            </Typography>
            <Typography sx={{ mb: 2, fontWeight: 'medium' }}>
              Actúa como un experto en documentos históricos y visión artificial.
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Typography paragraph>
                Analiza una página de un libro antiguo y determina si contiene solo texto o ilustraciones significativas.
              </Typography>
              <Typography variant="h6" sx={{ color: '#4070F4', mb: 1 }}>Debes:</Typography>
              <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                <li>Ignorar figuras humanas en el pie de página</li>
                <li>Ignorar anuncios ilustrativos en el pie de página</li>
                <li>Diferenciar entre ilustraciones intencionales y decorativas</li>
                <li>Ignorar sellos, marcas de agua e imágenes en el pie de página</li>
                <li>Evaluar el contexto histórico y las técnicas de impresión de la época</li>
              </ul>
            </Box>
          </Box>
        </Modal>

        {/* Modal 3 */}
        <Modal
          open={openModal3}
          onClose={() => setOpenModal3(false)}
          closeAfterTransition
        >
          <Box sx={{
            ...modalStyle,
            ...(openModal3 && {
              '&.MuiBox-root': {
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 1
              }
            })
          }}>
            <Typography variant="h5" gutterBottom sx={{ color: '#4070F4', mb: 3 }}>
              Prompt de Descripción de Imágenes
            </Typography>
            <Typography sx={{ mb: 2, fontWeight: 'medium' }}>
              Actúa como un experto en documentos históricos y visión artificial.
            </Typography>

            <Box sx={{ mb: 3 }}>
              <Typography paragraph>
                Proporciona una descripción detallada de cualquier imagen relevante de la página.
              </Typography>
              <Typography variant="h6" sx={{ color: '#4070F4', mb: 1 }}>La descripción debe incluir:</Typography>
              <ol style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                <li>Tema central, especificando si se trata de personas, objetos, paisajes, o escenas.</li>
                <li>Características visuales, como el estilo artístico, tipo de trazo, técnicas de sombreado.</li>
                <li>Elementos destacados, como vestimenta, gestos, expresiones faciales, o símbolos.</li>
                <li>Contexto histórico o cultural sugerido por la imagen, si es evidente.</li>
              </ol>
            </Box>
          </Box>
        </Modal>
            </Box>
          </Stack>
        </Box>

        {/* Resultados de las pruebas */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PlaylistAddCheckCircleIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Análisis de Resultados</Typography>
              

              {/* Resto del contenido existente */}
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                1. Transcripción de Texto
              </Typography>
              <Typography paragraph>
                El modelo 1.5 demostró un rendimiento superior con un promedio de <strong>9.54/10</strong>, mientras que el modelo 2.0 alcanzó <strong>8.78/10</strong>. Las calificaciones individuales variaron entre <strong>8</strong> y <strong>10</strong>. El modelo 1.5 mostró mayor consistencia en la calidad de las transcripciones, aunque presentó dificultades con el orden de lectura. Por su parte, el modelo 2.0, a pesar de ser más reciente, mantuvo los guiones divisorios y no respetó la estructura por renglones, lo cual afectó su puntuación.
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                2. Identificación de Imágenes
              </Typography>
              <Typography paragraph>
                En esta categoría, los resultados fueron sobresalientes. El modelo 1.5 alcanzó un promedio de <strong>9.75/10</strong>, mientras que el modelo 2.0 logró una puntuación perfecta de <strong>10/10</strong>. La única variación se observó en las muestras 9 y 10 del modelo 1.5, que obtuvieron <strong>8</strong> y <strong>7.5</strong> respectivamente, debido a que no detectó algunas imágenes presentes en las páginas.
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                3. Descripción de Imágenes
              </Typography>
              <Typography paragraph>
                Para esta evaluación, se consideraron únicamente las páginas que contenían imágenes (1, 6, 7, 8, 9 y 10). Ambos modelos obtuvieron un promedio de <strong>8.33/10</strong>. Es importante mencionar que las páginas 2, 3, 4 y 5 fueron excluidas del análisis por no contener imágenes. Las calificaciones se mantuvieron consistentes entre ambos modelos, con una notable excepción en la página 7, donde ambos recibieron una calificación de <strong>5/10</strong>, lo que sugiere dificultades específicas con ese tipo particular de imagen.
              </Typography>
              {/* Nuevo botón y contenido */}
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Prueba con Segundo Prompt
              </Typography>
              <Button 
                variant="contained" 
                onClick={() => setOpenModal4(true)} 
                sx={{ my: 2 }}
              >
                Ver Segundo Prompt Transcripciones
              </Button>
              <Typography paragraph>
                Este segundo prompt tuvo la intención de ser un poco más claro respecto al formato ya que en las pruebas anteriores de transcripciones este fue la principal falla con el modelo.
              </Typography>
              <Typography paragraph>
                Ahora en este caso de 10 páginas que se probaron solo 2 fueron transcritas en el formato deseado.
              </Typography>

              {/* Nueva sección Modelo 2.0 Flash_Thinking */}
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Modelo 2.0 Flash_Thinking
              </Typography>
              <Typography paragraph>
                Se probó con el mismo prompt y se obtuvieron los siguientes resultados:
              </Typography>
              <Typography component="div" sx={{ pl: 2 }}>
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                  <li>Pagina 1: Error: Meaning that the model was reciting from copyrighted material.</li>
                  <li>Página 2: 5 Transcribió la mitad de la página</li>
                  <li>Página 3: Error: Meaning that the model was reciting from copyrighted material.</li>
                  <li>Página 4: 8, omitió un parrafo pequeño del inicio</li>
                  <li>Página 5: 10</li>
                  <li>Página 6: 10</li>
                  <li>Página 7: 10</li>
                  <li>Página 8: 10</li>
                  <li>Página 9: 10</li>
                  <li>Página 10: 10</li>
                </ul>
              </Typography>
              <Typography sx={{ mt: 2 }}>
                <strong>Puntos a favor:</strong> fueron el formato y orden
              </Typography>
              <Typography>
                <strong>Puntos de fallo:</strong> Integridad y errores
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Nueva sección de Precios y Límites */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PlaylistAddCheckCircleIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Límites y Especificaciones Técnicas</Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Límites de frecuencia
              </Typography>
              <Typography paragraph>
                Los límites de frecuencia son los siguientes:
              </Typography>
              <Typography component="div" sx={{ mb: 2 }}>
                <ul>
                  <li>RPM: Solicitudes por minuto</li>
                  <li>RPD: Solicitudes por día</li>
                  <li>TPM: Tokens por minuto</li>
                </ul>
              </Typography>
              <Typography paragraph>
                Ejemplo: Si nuestro límite de RPM es de 20 y hacemos 21 solicitudes en 1 minuto se generará un error.
              </Typography>
              <Typography paragraph>
                Los límites de frecuencia se aplican por proyecto, no por clave de API.
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Límites de tarifas
              </Typography>
              
              <Typography variant="subtitle2" sx={{ mt: 1, mb: 1 }}>Gratuita:</Typography>
              <TableContainer component={Paper} sx={{ mb: 2 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Modelo</TableCell>
                      <TableCell>RPM</TableCell>
                      <TableCell>TPM</TableCell>
                      <TableCell>RPD</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>Gemini 2.0 Flash</TableCell>
                      <TableCell>15</TableCell>
                      <TableCell>1,000,000</TableCell>
                      <TableCell>1,500</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Gemini 2.0 Flash Thinking Experimental 01-21</TableCell>
                      <TableCell>10</TableCell>
                      <TableCell>4,000,000</TableCell>
                      <TableCell>1,500</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Gemini 1.5 Flash</TableCell>
                      <TableCell>15</TableCell>
                      <TableCell>1,000,000</TableCell>
                      <TableCell>1,500</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>

              <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>Nivel 1 pagado:</Typography>
              <TableContainer component={Paper} sx={{ mb: 2 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Modelo</TableCell>
                      <TableCell>RPM</TableCell>
                      <TableCell>TPM</TableCell>
                      <TableCell>RPD</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>Gemini 2.0 Flash</TableCell>
                      <TableCell>2,000</TableCell>
                      <TableCell>4,000,000</TableCell>
                      <TableCell>--</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Gemini 2.0 Flash Thinking Experimental 01-21</TableCell>
                      <TableCell>10</TableCell>
                      <TableCell>4,000,000</TableCell>
                      <TableCell>--</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Gemini 1.5 Flash</TableCell>
                      <TableCell>2,000</TableCell>
                      <TableCell>4,000,000</TableCell>
                      <TableCell>--</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>

              <Typography paragraph>
                Para una consulta más precisa{' '}
                <Link 
                  href="https://ai.google.dev/gemini-api/docs/rate-limits?hl=es-419#how-rate-limits-work"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  haga click aquí
                </Link>
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Precios
              </Typography>
              <Typography paragraph>
                Según Google AI Studio:
              </Typography>
              <Typography paragraph>
                Hay un plan llamado "Pay-as-you-go per 1M tokens"
              </Typography>
              <Typography component="div" sx={{ mb: 2 }}>
                <strong>Sus límites son:</strong>
                <ul>
                  <li>2,000 RPM</li>
                  <li>4,000,000 TPM</li>
                </ul>
              </Typography>
              <Typography component="div" sx={{ mb: 2 }}>
                <strong>Precio de entrada (Input)</strong>
                <ul>
                  <li>$0.075 (prompts &le; 128K tokens)</li>
                  <li>$0.15 (prompts &gt; 128K tokens)</li>
                </ul>
              </Typography>
              <Typography component="div" sx={{ mb: 2 }}>
                <strong>Precio salida (outputs)</strong>
                <ul>
                  <li>$0.30 (prompts &le; 128K tokens)</li>
                  <li>$0.60 (prompts &gt; 128K tokens)</li>
                </ul>
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Funcionalidades Disponibles en Flash 2.0
              </Typography>
              <Typography component="div">
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                  <li>• Resultados estructurados: ✅ Admitido</li>
                  <li>• Almacenamiento en caché: ⏳ Próximamente</li>
                  <li>• Ajuste: ❌ No compatible</li>
                  <li>• Llamada a función: ✅ Admitido</li>
                  <li>• Ejecución de código: ✅ Admitido</li>
                  <li>• Búsqueda: ✅ Admitido</li>
                </ul>
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Conclusiones y Recomendaciones - Nueva sección */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PlaylistAddCheckCircleIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Conclusiones y Recomendaciones</Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Ventajas Principales
              </Typography>
              <ul>
                <li>Excelente precisión en identificación de imágenes (9.75-10/10)</li>
                <li>Alta calidad en transcripciones con el modelo 1.5 (9.54/10)</li>
                <li>Precios competitivos en comparación con otras APIs</li>
              </ul>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Áreas de Mejora
              </Typography>
              <ul>
                <li>Inconsistencias en el formato de transcripción del modelo 2.0</li>
                <li>Limitaciones en el procesamiento de material con derechos de autor</li>
                <li>Variabilidad en la calidad de descripción de imágenes específicas</li>
              </ul>

              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                Recomendaciones de Uso
              </Typography>
              <Typography paragraph>
                Para optimizar el uso de Gemini en BARPE, se recomienda:
              </Typography>
              <ul>
                <li>Utilizar el modelo 1.5 para transcripciones de texto</li>
                <li>Implementar el modelo 2.0 para identificación de imágenes</li>
                <li>Considerar el plan pagado para proyectos a gran escala</li>
                <li>Mantener un sistema de respaldo para casos de límites de frecuencia</li>
              </ul>
            </Box>
          </Stack>
        </Box>

      </Paper>

      {/* Nuevo Modal */}
      <Modal
        open={openModal4}
        onClose={() => setOpenModal4(false)}
        closeAfterTransition
      >
        <Box sx={{
          ...modalStyle,
          ...(openModal4 && {
            '&.MuiBox-root': {
              transform: 'translate(-50%, -50%) scale(1)',
              opacity: 1
            }
          })
        }}>
          <Typography variant="h5" gutterBottom sx={{ color: '#4070F4', mb: 3 }}>
            Segundo Prompt de Transcripción
          </Typography>
          <Typography sx={{ whiteSpace: 'pre-line' }}>
            Tienes la tarea de transcribir manualmente el texto de la página que se va a adjuntar. Sigue estas instrucciones para asegurar una transcripción completa y precisa:

            1. **Tipo de texto:** Se trata de un texto formal.

            2. **Estructura del texto:**
               - Transcribe todos los párrafos sin omitir ninguno.
               - Divide el texto en párrafos bien estructurados.
               - Asegúrate de que las palabras estén completas, sin guiones divisorios. Por ejemplo:
                 - Si el texto en la imagen muestra 'Juven-\ncio', transcribe como 'Juvencio'.
                 - Si el texto en la imagen muestra 'infor-\nmación', transcribe como 'información'.
               - Si el texto está organizado en columnas, transcribe primero la columna de la izquierda, luego la siguiente columna y así sucesivamente.

            3. **Omisión de elementos irrelevantes:**
               - Omite las marcas de agua visibles en la página.
               - No incluyas los números de página ni los índices.

            4. **Formato:**
               - Asegúrate de que el texto esté codificado en formato UTF-8.
               - Sigue la estructura del texto como lo haría un humano, de izquierda a derecha.

            5. **Texto vacío:** Si no encuentras texto, la salida debe ser vacía.

            6. **Naturalidad:** Asegúrate de que la transcripción sea fluida y natural, como si la hubiera escrito una persona.

            No incluyas ningún comentario adicional, solo el texto transcribido.
          </Typography>
        </Box>
      </Modal>

    </Box>
  );
};

export default Gemini;
