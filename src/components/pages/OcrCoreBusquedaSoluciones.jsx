import React, { useContext } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Stack,
  Link
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const OcrCoreBusquedaSoluciones = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Búsqueda de Soluciones OCR
      </Typography>

      {/* Sección de Búsqueda de Nuevas Soluciones */}
      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', maxWidth: 1200, width: '100%', margin: '0 auto', mb: 3 }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <SearchIcon />
            <Typography variant="h6">Búsqueda de Nuevas Soluciones</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se empezaron a buscar nuevas alternativas para obtener un nuevo texto acorde al contenido y sobre todo limpio. Por medio de investigaciones encontramos varias alternativas de procesamiento óptico como Notable y demás, pero hubo una que entregaba resultados bastante prometedores, llegando a tener una efectividad del 90%.
          </Typography>
          
          <Typography paragraph>
            La búsqueda de soluciones más eficientes para el OCR se centró en herramientas comerciales que ofrecieran mayor precisión y capacidad para manejar documentos complejos. Entre las alternativas evaluadas se encontraban:
          </Typography>
          
          <ul>
            <li>
              <Typography paragraph>
                <strong>Notable PDF:</strong> Una plataforma en línea que ofrece capacidades de OCR, pero con limitaciones en cuanto al procesamiento por lotes y personalización.
              </Typography>
            </li>
            <li>
              <Typography paragraph>
                <strong>Adobe Acrobat Pro:</strong> Solución robusta pero no cuenta con servicio de API, además de sus costos elevados de licenciamiento para el volumen de documentos a procesar.
              </Typography>
            </li>
            <li>
              <Typography paragraph>
                <strong>Microsoft Azure Computer Vision:</strong> Servicio de reconocimiento óptico de caracteres con capacidades avanzadas pero no cumplía con la calidad requerida para el procesamiento de los documentos de BARPE.
              </Typography>
            </li>
            <li>
              <Typography paragraph>
                <strong>ABBYY OCR:</strong> Destacó por su alta precisión y capacidades como reconocimiento multilingüe. Sin embargo, no se implementó debido a sus costos elevados.
              </Typography>
            </li>
          </ul>
          
          <Typography paragraph>
            Esta evaluación financiera llevó a la exploración de alternativas más rentables, lo que eventualmente condujo al equipo a considerar soluciones basadas en inteligencia artificial, aprovechando los avances recientes en el campo del procesamiento de lenguaje natural y visión por computadora.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default OcrCoreBusquedaSoluciones; 