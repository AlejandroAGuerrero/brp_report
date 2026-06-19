import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Stack, 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  List,
  ListItem,
  ListItemText,
  TableContainer,
  Link
} from '@mui/material';
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import SearchIcon from '@mui/icons-material/Search';
import BuildIcon from '@mui/icons-material/Build';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CompareIcon from '@mui/icons-material/Compare';

const OcrCore = () => {
  const comparisonData = [
    { page: 1, openai: [9.8, 9.9, 10], gemini: [10, 10, 10], deepseek: [10, 10, 10] },
    { page: 2, openai: [9.5, 10, 10], gemini: [10, 10, 10], deepseek: [10, 10, 10] },
    { page: 3, openai: [9, 10, 10], gemini: [9.8, 10, 10], deepseek: [10, 10, 10] },
    { page: 4, openai: [8.5, 10, 10], gemini: [10, 10, 10], deepseek: [10, 10, 10] },
    { page: 5, openai: [5, 10, 10], gemini: [10, 10, 10], deepseek: [9.8, 10, 10] },
    { page: 6, openai: [9, 5, 10], gemini: [10, 10, 7], deepseek: [9.9, 10, 10] },
    { page: 7, openai: [10, 5, 10], gemini: [7, 10, 7], deepseek: [10, 10, 10] },
    { page: 8, openai: [5, 10, 5], gemini: [10, 10, 10], deepseek: [10, 10, 7] },
    { page: 9, openai: [9.5, 10, 10], gemini: [10, 10, 10], deepseek: [10, 10, 10] },
    { page: 10, openai: [9.5, 10, 7], gemini: [10, 10, 7], deepseek: [9, 10, 8] }
  ];

  const calculateAverages = () => {
    const totals = { openai: [0, 0, 0], gemini: [0, 0, 0], deepseek: [0, 0, 0] };
    comparisonData.forEach(row => {
      ['openai', 'gemini', 'deepseek'].forEach((model, i) => {
        row[model].forEach((val, j) => totals[model][j] += val);
      });
    });
    
    return {
      openai: totals.openai.map(sum => (sum / comparisonData.length).toFixed(2)),
      gemini: totals.gemini.map(sum => (sum / comparisonData.length).toFixed(2)),
      deepseek: totals.deepseek.map(sum => (sum / comparisonData.length).toFixed(2))
    };
  };

  const averages = calculateAverages();

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Evolución de los Sistemas OCR en BARPE
      </Typography>

      {/* Sección de Antecedentes */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <HistoryEduIcon />
            <Typography variant="h6">Antecedentes de OCR</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            En la versión original de BARPE, los libros del acervo ya habían sido procesados con una herramienta de OCR de código abierto, llamada Tesseract. A pesar de haber cumplido su propósito en algunos libros, esta herramienta presentaba resultados con caracteres extraños, palabras erróneas y símbolos sin relación alguna con los textos.
          </Typography>
        </Box>
      </Paper>

      {/* Sección de Búsqueda de Nuevas Soluciones */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SearchIcon />
            <Typography variant="h6">Búsqueda de Nuevas Soluciones</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se empezaron a buscar nuevas alternativas para obtener un nuevo texto acorde al contenido y sobre todo limpio. Por medio de investigaciones encontramos varias alternativas de procesamiento óptico como Notable y demás, pero hubo una que entregaba resultados bastante prometedores, llegando a tener una efectividad del 90%.
          </Typography>
        </Box>
      </Paper>

      {/* Sección de ABBY OCR */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <BuildIcon />
            <Typography variant="h6">ABBY OCR</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Una herramienta de reconocimiento óptico la cual por medio de la API se le podía adjuntar el archivo PDF y esta se encargaba de procesar el documento y devolvía uno nuevo con un OCR nuevo y en mejor estado (Un rango 90% - 95% de precisión).
          </Typography>
          <Typography paragraph>
            Sin embargo, los costos eran demasiados altos. Los cálculos presentaban que procesar todos los libros de BARPE (540,000 páginas) habría costado hasta $90,000 dólares aproximadamente.
          </Typography>
        </Box>
      </Paper>

      {/* Sección de Modelos de IA */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SmartToyIcon />
            <Typography variant="h6">Modelos de IA</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            A este punto se decidió intentar implementar modelos de IA, específicamente de OpenAI para obtener transcripciones de los textos de las páginas utilizando la función de poder adjuntar una imagen y un prompt. Al comienzo se obtenían resultados con una eficiencia de 75%, pero con el paso del tiempo, llegó una herramienta que cambiaría el panorama.
          </Typography>
        </Box>
      </Paper>

      {/* Sección de Fine Tuning */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <PsychologyIcon />
            <Typography variant="h6">Fine Tunning ó Entrenamiento</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Con la llegada de poder entrenar modelos acompañados de prompts e imágenes, se le pudo indicar a nuestro modelo la forma correcta de transcribir enfatizando en los principales puntos como integridad que se refiere a transcribir los textos tal cuales están, orden que se refiere a seguir la estructura como lo haría un humano y estructura que se refiere a que el texto esté transcrito en el orden deseado.
          </Typography>
          <Typography paragraph>
            Se adjunta un ejemplo de entrenamiento de OpenAI:{' '}
            <Link href="https://docs.google.com/spreadsheets/d/1BrzZC5uzeI_DNnt-2bjfe-_SSSZu5OPMIPboLgHdCq0/edit?gid=0#gid=0" target="_blank" rel="noopener">
              Ver documento de entrenamiento
            </Link>
          </Typography>
          <Typography paragraph>
            Con Open AI y sus entrenamientos se llegó a una eficiencia de 90% - 95%.
          </Typography>
          <Typography paragraph>
            Posteriormente fueron surgiendo nuevas tecnologías de IA e incluso una que tenía enfoque en OCR, tales como Gemini, Deepseek y MistralAI. Estas tecnologías fueron de igual manera probadas y analizadas para determinar su desempeño, a continuación se muestra una tabla comparativa del desempeño de OpenAI, Gemini y Deepseek del 30 de enero de 2025.
          </Typography>
        </Box>
      </Paper>

      {/* Sección de Comparativas */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CompareIcon />
            <Typography variant="h6">Comparativas de IAs</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Box sx={{ mt: 4, bgcolor: '#f5f7fa', p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>Criterios de Evaluación:</Typography>
            <List>
              <ListItem>
                <ListItemText 
                  primary="Integridad (Int)" 
                  secondary="Evalúa qué tan fiel es el contenido transcrito respecto al texto original, considerando precisión en palabras, números y signos."
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Estructura (Est)" 
                  secondary="Mide si el texto se transcribió en el formato deseado, manteniendo la organización y disposición requerida."
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Orden (Ord)" 
                  secondary="Evalúa si se respetó la secuencia correcta del texto original en la transcripción final."
                />
              </ListItem>
            </List>
          </Box>

          {/* Tabla de comparación */}
          <TableContainer component={Paper} sx={{ mt: 4 }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Página</TableCell>
                  <TableCell colSpan={3} align="center">OpenAI</TableCell>
                  <TableCell colSpan={3} align="center">Gemini</TableCell>
                  <TableCell colSpan={3} align="center">DeepSeek</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell></TableCell>
                  <TableCell align="center">Int</TableCell>
                  <TableCell align="center">Est</TableCell>
                  <TableCell align="center">Ord</TableCell>
                  <TableCell align="center">Int</TableCell>
                  <TableCell align="center">Est</TableCell>
                  <TableCell align="center">Ord</TableCell>
                  <TableCell align="center">Int</TableCell>
                  <TableCell align="center">Est</TableCell>
                  <TableCell align="center">Ord</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {comparisonData.map((row) => (
                  <TableRow key={row.page}>
                    <TableCell>{row.page}</TableCell>
                    {row.openai.map((value, index) => (
                      <TableCell key={`openai-${index}`} align="center">{value}</TableCell>
                    ))}
                    {row.gemini.map((value, index) => (
                      <TableCell key={`gemini-${index}`} align="center">{value}</TableCell>
                    ))}
                    {row.deepseek.map((value, index) => (
                      <TableCell key={`deepseek-${index}`} align="center">{value}</TableCell>
                    ))}
                  </TableRow>
                ))}
                <TableRow sx={{ bgcolor: '#f5f7fa' }}>
                  <TableCell>Promedio</TableCell>
                  {averages.openai.map((value, index) => (
                    <TableCell key={`avg-openai-${index}`} align="center">{value}</TableCell>
                  ))}
                  {averages.gemini.map((value, index) => (
                    <TableCell key={`avg-gemini-${index}`} align="center">{value}</TableCell>
                  ))}
                  {averages.deepseek.map((value, index) => (
                    <TableCell key={`avg-deepseek-${index}`} align="center">{value}</TableCell>
                  ))}
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          {/* Resumen de resultados */}
          <Box sx={{ mt: 4, bgcolor: '#f5f7fa', p: 3, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>Resumen de Resultados:</Typography>
            <List>
              <ListItem>
                <ListItemText 
                  primary="DeepSeek" 
                  secondary="Obtuvo el mejor rendimiento general con 97.9%, destacando especialmente en integridad (9.87) y estructura (10)."
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="Gemini" 
                  secondary="Segundo mejor rendimiento con 95.9%, con excelente estructura (10) y muy buena integridad (9.68)."
                />
              </ListItem>
              <ListItem>
                <ListItemText 
                  primary="OpenAI" 
                  secondary="Rendimiento de 88.9%, con buenos resultados en orden (9.2) pero más variable en integridad (8.48)."
                />
              </ListItem>
            </List>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default OcrCore;

/*
- Antecedentes de OCR utilizados (Mencionar el OCR que ya se tenia, OCR que se tomaron en cuanta antes ABBY, etc)
  - Búsqueda de nuevas soluciones OCR (Pruebas e investigaciones de modelos de IA OpenAI, Gemini, Mistral, mencionar tambien practicas como entrenamiento, etc)
- Preprocesamiento de Documentos
  - Normalización de texto
  - Eliminación de ruido visual
  - Corrección de orientación
- Extracción de Contenido
  - Segmentación de documentos
  - Identificación de estructuras (tablas, párrafos, listas)
  - Clasificación de contenido
- Validación y Control de Calidad
  - Métricas de precisión en transcripción
  - Detección de errores comunes
  - Procesos de verificación
*/