import React, { useState } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack, 
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
  Chip
} from '@mui/material';
import CalculateIcon from '@mui/icons-material/Calculate';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import DataUsageIcon from '@mui/icons-material/DataUsage';
import InfoIcon from '@mui/icons-material/Info';

const CohereCostos = () => {
  // Estado para los inputs del calculador
  const [numPaginas, setNumPaginas] = useState(53840);
  const [numLibros, setNumLibros] = useState(3254);
  const [caracteresPromedio, setCaracteresPromedio] = useState(2000);
  const [tokensPromedio, setTokensPromedio] = useState(500);
  const [oracionesPorPagina, setOracionesPorPagina] = useState(15);
  
  // Cálculos de costos
  const calcularCostos = () => {
    // Estimación de tokens por página
    const tokensEstimados = numPaginas * tokensPromedio;
    
    // Precios de Cohere (según documentación actual)
    const precioPorMillonTokensEmbedding = 1.00; // $1.00 por millón de tokens para embeddings
    
    // Cálculo de costos por páginas
    const costoTotalEmbeddings = (tokensEstimados / 1000000) * precioPorMillonTokensEmbedding;
    
    // Cálculo para oraciones
    const totalOraciones = numPaginas * oracionesPorPagina;
    
    // Para el enfoque por oraciones, cada oración requiere su propio embedding
    // Lo que significa que necesitamos procesar más tokens en total
    // Asumimos un factor de overhead por cada embedding individual
    const factorOverheadPorEmbedding = 1.5; // Cada embedding individual tiene un overhead
    
    // Tokens por oración (con un mínimo para asegurar embeddings efectivos)
    const tokensMinimoPorEmbedding = 20;
    const tokensEstimadosPorOracion = Math.max(tokensPromedio / oracionesPorPagina, tokensMinimoPorEmbedding);
    
    // El total de tokens es mayor porque cada oración tiene su propio embedding con overhead
    const tokensEstimadosOraciones = totalOraciones * tokensEstimadosPorOracion * factorOverheadPorEmbedding;
    
    const costoTotalOraciones = (tokensEstimadosOraciones / 1000000) * precioPorMillonTokensEmbedding;
    
    return {
      tokensEstimados,
      costoTotalEmbeddings,
      totalOraciones,
      tokensEstimadosOraciones,
      costoTotalOraciones
    };
  };
  
  const resultados = calcularCostos();
  
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Paper elevation={3} sx={{ borderRadius: 4, overflow: 'hidden', mb: 4 }}>
        <Box sx={{ p: 3, bgcolor: '#4070F4', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <MonetizationOnIcon />
            <Typography variant="h5">Estimación de Costos de Cohere Embeddings</Typography>
          </Stack>
        </Box>
        
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <InfoIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Información General</Typography>
              <Typography paragraph>
                Cohere ofrece servicios de embeddings que permiten convertir texto en vectores numéricos para búsquedas semánticas. 
                Para la biblioteca digital BARPE con {numLibros.toLocaleString()} libros y {numPaginas.toLocaleString()} páginas, 
                es importante estimar los costos asociados con la generación de embeddings.
              </Typography>
              
              <Typography paragraph>
                <strong>Precios actuales de Cohere (2023-2024):</strong>
              </Typography>
              
              <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                      <TableCell><strong>Servicio</strong></TableCell>
                      <TableCell><strong>Precio</strong></TableCell>
                      <TableCell><strong>Unidad</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell>Embeddings</TableCell>
                      <TableCell>$0.10</TableCell>
                      <TableCell>Por millón de tokens</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Embeddings (Nivel Enterprise)</TableCell>
                      <TableCell>Personalizado</TableCell>
                      <TableCell>Contactar a ventas</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Stack>
        </Box>
        
        <Divider />
        
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CalculateIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Calculadora de Costos</Typography>
              
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                mb: 3,
                border: '1px solid #e0e0e0'
              }}>
                <Stack spacing={3}>
                  <TextField
                    label="Número de libros"
                    type="number"
                    value={numLibros}
                    onChange={(e) => setNumLibros(Number(e.target.value))}
                    fullWidth
                    variant="outlined"
                    size="small"
                  />
                  
                  <TextField
                    label="Número de páginas"
                    type="number"
                    value={numPaginas}
                    onChange={(e) => setNumPaginas(Number(e.target.value))}
                    fullWidth
                    variant="outlined"
                    size="small"
                  />
                  
                  <TextField
                    label="Caracteres promedio por página"
                    type="number"
                    value={caracteresPromedio}
                    onChange={(e) => setCaracteresPromedio(Number(e.target.value))}
                    fullWidth
                    variant="outlined"
                    size="small"
                    helperText="Estimado para cálculos de tokens"
                  />
                  
                  <TextField
                    label="Tokens promedio por página"
                    type="number"
                    value={tokensPromedio}
                    onChange={(e) => setTokensPromedio(Number(e.target.value))}
                    fullWidth
                    variant="outlined"
                    size="small"
                    helperText="Aproximadamente 1 token = 4 caracteres en inglés, 3 caracteres en español"
                  />
                  
                  <TextField
                    label="Oraciones promedio por página"
                    type="number"
                    value={oracionesPorPagina}
                    onChange={(e) => setOracionesPorPagina(Number(e.target.value))}
                    fullWidth
                    variant="outlined"
                    size="small"
                    helperText="Para estimación de costos por oraciones"
                  />
                  
                  <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={() => calcularCostos()}
                    startIcon={<CalculateIcon />}
                  >
                    Recalcular
                  </Button>
                </Stack>
              </Box>
              
              <Typography variant="h6" gutterBottom>Resultados</Typography>
              
              <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                      <TableCell colSpan={2}><strong>Totales de la Biblioteca BARPE</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <TableRow>
                      <TableCell><strong>Total de libros</strong></TableCell>
                      <TableCell>{numLibros.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Total de páginas (todos los libros)</strong></TableCell>
                      <TableCell>{numPaginas.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Promedio de páginas por libro</strong></TableCell>
                      <TableCell>{(numPaginas / numLibros).toFixed(1)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Total de oraciones estimadas (todos los libros)</strong></TableCell>
                      <TableCell>{resultados.totalOraciones.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Total de caracteres estimados (todos los libros)</strong></TableCell>
                      <TableCell>{(numPaginas * caracteresPromedio).toLocaleString()}</TableCell>
                    </TableRow>
                    
                    <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                      <TableCell colSpan={2}><strong>Estimación de Tokens y Costos</strong></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Tokens estimados (total por páginas)</strong></TableCell>
                      <TableCell>{resultados.tokensEstimados.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Tokens estimados (total por oraciones)</strong></TableCell>
                      <TableCell>{resultados.tokensEstimadosOraciones.toLocaleString()}</TableCell>
                    </TableRow>
                    <TableRow sx={{ bgcolor: '#e3f2fd' }}>
                      <TableCell><strong>COSTO TOTAL BIBLIOTECA (por páginas)</strong></TableCell>
                      <TableCell><strong>${resultados.costoTotalEmbeddings.toFixed(2)}</strong></TableCell>
                    </TableRow>
                    <TableRow sx={{ bgcolor: '#e3f2fd' }}>
                      <TableCell><strong>COSTO TOTAL BIBLIOTECA (por oraciones)</strong></TableCell>
                      <TableCell><strong>${resultados.costoTotalOraciones.toFixed(2)}</strong></TableCell>
                    </TableRow>
                    
                    <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                      <TableCell colSpan={2}><strong>Costos Unitarios</strong></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Costo por página</strong></TableCell>
                      <TableCell>${(resultados.costoTotalEmbeddings / numPaginas).toFixed(6)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Costo por libro</strong></TableCell>
                      <TableCell>${(resultados.costoTotalEmbeddings / numLibros).toFixed(4)}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><strong>Costo por oración</strong></TableCell>
                      <TableCell>${(resultados.costoTotalOraciones / resultados.totalOraciones).toFixed(6)}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Stack>
        </Box>
        
        <Divider />
        
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <DataUsageIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Optimización de Costos</Typography>
              
              <Typography paragraph>
                Para optimizar los costos de embeddings en un proyecto de biblioteca digital, considere las siguientes estrategias:
              </Typography>
              
              <Box sx={{ mb: 2 }}>
                <Chip 
                  label="Chunking inteligente" 
                  color="primary" 
                  size="small" 
                  sx={{ mr: 1, mb: 1 }} 
                />
                <Chip 
                  label="Procesamiento por lotes" 
                  color="primary" 
                  size="small" 
                  sx={{ mr: 1, mb: 1 }} 
                />
                <Chip 
                  label="Embeddings incrementales" 
                  color="primary" 
                  size="small" 
                  sx={{ mr: 1, mb: 1 }} 
                />
                <Chip 
                  label="Compresión de tokens" 
                  color="primary" 
                  size="small" 
                  sx={{ mr: 1, mb: 1 }} 
                />
              </Box>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>1. Chunking Inteligente</Typography>
              <Typography paragraph sx={{ pl: 2 }}>
                Divida el texto en fragmentos significativos (párrafos o secciones) en lugar de procesar páginas completas. 
                Esto puede reducir la redundancia y mejorar la relevancia de las búsquedas.
              </Typography>
              
              <Typography paragraph sx={{ pl: 2 }}>
                <strong>¿Por qué no dividir por oraciones?</strong> Aunque dividir por oraciones puede parecer más granular, 
                este enfoque presenta varios problemas: (1) las oraciones individuales suelen carecer de suficiente contexto 
                semántico para generar embeddings útiles, (2) aumenta significativamente el número total de embeddings a almacenar 
                y consultar, incrementando costos de almacenamiento y tiempo de búsqueda, y (3) fragmenta excesivamente la 
                información, dificultando la recuperación de conceptos que se desarrollan a lo largo de múltiples oraciones. 
                Las páginas o párrafos ofrecen un mejor equilibrio entre contexto semántico y granularidad.
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>2. Procesamiento por Lotes</Typography>
              <Typography paragraph sx={{ pl: 2 }}>
                Procese los embeddings en lotes grandes para aprovechar las economías de escala en la API de Cohere.
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>3. Embeddings Incrementales</Typography>
              <Typography paragraph sx={{ pl: 2 }}>
                Genere embeddings solo para contenido nuevo o modificado, manteniendo un registro de lo que ya ha sido procesado.
              </Typography>
              
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1 }}>4. Plan Enterprise</Typography>
              <Typography paragraph sx={{ pl: 2 }}>
                Para volúmenes grandes como el de BARPE (más de 50,000 páginas), considere contactar a Cohere para un plan 
                Enterprise con tarifas personalizadas.
              </Typography>
              
              <Box sx={{ 
                bgcolor: '#e3f2fd', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid #90caf9',
                mt: 2
              }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  Recomendación para BARPE
                </Typography>
                <Typography>
                  Dado el volumen de {numPaginas.toLocaleString()} páginas, se recomienda implementar una estrategia de chunking por párrafos 
                  o secciones temáticas, lo que podría reducir el volumen de tokens hasta en un 30-40% manteniendo la calidad 
                  de las búsquedas semánticas. Además, considere negociar un plan Enterprise con Cohere para obtener mejores tarifas.
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default CohereCostos;