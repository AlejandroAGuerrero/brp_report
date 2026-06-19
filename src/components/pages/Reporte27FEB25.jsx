import React, { useContext } from 'react';
import { Typography, Box, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import PaidIcon from '@mui/icons-material/Paid';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte27FEB25 = () => {
  const { darkMode } = useContext(ThemeContext);
  const openAIPrices = [
    { model: 'gpt-4o | gpt-4o-2024-08-06', input: '$2.50', output: '$10.00', cache: '$1.25' },
    { model: 'gpt-4o-mini | gpt-4o-mini-2024-07-18', input: '$0.15', output: '$0.60', cache: '$0.075' }
  ];

  const geminiPrices = [
    { model: 'Gemini 1.5 Pro', input128k: '$1.25', input1m: '$2.50', output128k: '$5.00', output1m: '$10.00', cache128k: '$0.3125', cache1m: '$0.625' },
    { model: 'Gemini 1.5 Flash', input128k: '$0.075', input1m: '$0.15', output128k: '$0.30', output1m: '$0.60', cache128k: '$0.01875', cache1m: '$0.0375' }
  ];

  const openAITraining = [
    { model: 'ENTRENAMIENTO gpt-4o-2024-08-06', training: '$25.00', input: '$3.75', output: '$15.00', cache: '$1.875' },
    { model: 'ENTRENAMIENTO gpt-4o-mini-2024-07-18', training: '$3.00', input: '$0.30', output: '$1.2', cache: '$0.15' }
  ];

  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Comparativa de Precios: OpenAI vs Gemini
      </Typography>

      <Paper elevation={3} sx={{ p: 0, borderRadius: 4, overflow: 'hidden', width: '100%', margin: '0 auto' }}>
        {/* Sección Principal */}
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <HelpOutlineIcon />
            <Typography variant="h6">Precios por Millón de Tokens</Typography>
          </Stack>
        </Box>

        {/* Precios OpenAI */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PaidIcon sx={{ color: '#4070F4' }} />
            <Box sx={{ width: '100%' }}>
              <Typography variant="h6" gutterBottom>Precios OpenAI</Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell>Modelo</TableCell>
                      <TableCell align="right">Entrada por 1M</TableCell>
                      <TableCell align="right">Salida por 1M</TableCell>
                      <TableCell align="right">Entrada con cache por 1M</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {openAIPrices.map((row) => (
                      <TableRow key={row.model}>
                        <TableCell component="th" scope="row">{row.model}</TableCell>
                        <TableCell align="right">{row.input}</TableCell>
                        <TableCell align="right">{row.output}</TableCell>
                        <TableCell align="right">{row.cache}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Stack>
        </Box>

        {/* Precios Gemini */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PaidIcon sx={{ color: '#4070F4' }} />
            <Box sx={{ width: '100%' }}>
              <Typography variant="h6" gutterBottom>Precios Gemini</Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell>Modelo</TableCell>
                      <TableCell align="right">Entrada | Instrucción &lt;= 128K</TableCell>
                      <TableCell align="right">Entrada | Instrucción &gt; 128K</TableCell>
                      <TableCell align="right">Salida | Instrucción &lt;= 128K</TableCell>
                      <TableCell align="right">Salida | Instrucción &gt; 128K</TableCell>
                      <TableCell align="right">Cache | Instrucción &lt;= 128K</TableCell>
                      <TableCell align="right">Cache | Instrucción &gt; 128K</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {geminiPrices.map((row) => (
                      <TableRow key={row.model}>
                        <TableCell component="th" scope="row">{row.model}</TableCell>
                        <TableCell align="right">{row.input128k}</TableCell>
                        <TableCell align="right">{row.input1m}</TableCell>
                        <TableCell align="right">{row.output128k}</TableCell>
                        <TableCell align="right">{row.output1m}</TableCell>
                        <TableCell align="right">{row.cache128k}</TableCell>
                        <TableCell align="right">{row.cache1m}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              
              <Typography 
                sx={{ 
                  mt: 2, 
                  color: '#666',
                  fontSize: '0.875rem',
                  fontStyle: 'italic',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1
                }}
              >
                <strong>NOTA:</strong> El entrenamiento o ajuste no está disponible para Gemini 1.5 Pro, en cambio para Gemini 1.5 Flash se conservan los precios de entrada y salida
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Precios Entrenamiento OpenAI */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PaidIcon sx={{ color: '#4070F4' }} />
            <Box sx={{ width: '100%' }}>
              <Typography variant="h6" gutterBottom>Precios de Entrenamiento OpenAI</Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell>Modelo</TableCell>
                      <TableCell align="right">Training</TableCell>
                      <TableCell align="right">Entrada por 1M</TableCell>
                      <TableCell align="right">Salida por 1M</TableCell>
                      <TableCell align="right">Entrada con cache por 1M</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {openAITraining.map((row) => (
                      <TableRow key={row.model}>
                        <TableCell component="th" scope="row">{row.model}</TableCell>
                        <TableCell align="right">{row.training}</TableCell>
                        <TableCell align="right">{row.input}</TableCell>
                        <TableCell align="right">{row.output}</TableCell>
                        <TableCell align="right">{row.cache}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Stack>
        </Box>

        {/* Análisis de Costos Gemini */}
        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <PaidIcon sx={{ color: '#4070F4' }} />
            <Box sx={{ width: '100%' }}>
              <Typography variant="h6" gutterBottom>Análisis de Costos - Gemini 1.5 Flash</Typography>
              
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                      <TableCell>Página</TableCell>
                      <TableCell align="right">Tokens de Entrada</TableCell>
                      <TableCell align="right">Costo de Entrada (USD)</TableCell>
                      <TableCell align="right">Tokens de Salida</TableCell>
                      <TableCell align="right">Costo de Salida</TableCell>
                      <TableCell align="right">Costo Total (USD)</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[
                      { page: 1, inputTokens: 581, inputCost: 0.000044, outputTokens: 764, outputCost: 0.00023, totalCost: 0.000274 },
                      { page: 2, inputTokens: 581, inputCost: 0.000044, outputTokens: 1272, outputCost: 0.00038, totalCost: 0.000424 },
                      { page: 3, inputTokens: 581, inputCost: 0.000044, outputTokens: 1560, outputCost: 0.00047, totalCost: 0.000514 },
                      { page: 4, inputTokens: 581, inputCost: 0.000044, outputTokens: 1203, outputCost: 0.00036, totalCost: 0.000404 },
                      { page: 5, inputTokens: 581, inputCost: 0.000044, outputTokens: 1218, outputCost: 0.00037, totalCost: 0.000414 },
                      { page: 6, inputTokens: 581, inputCost: 0.000044, outputTokens: 920, outputCost: 0.00028, totalCost: 0.000324 },
                      { page: 7, inputTokens: 581, inputCost: 0.000044, outputTokens: 829, outputCost: 0.00025, totalCost: 0.000294 },
                      { page: 8, inputTokens: 581, inputCost: 0.000044, outputTokens: 1054, outputCost: 0.00032, totalCost: 0.000364 },
                      { page: 9, inputTokens: 581, inputCost: 0.000044, outputTokens: 1123, outputCost: 0.00034, totalCost: 0.000384 },
                      { page: 1, inputTokens: 581, inputCost: 0.000044, outputTokens: 762, outputCost: 0.00023, totalCost:  0.000274}
                    ].map((row) => (
                      <TableRow key={row.page}>
                        <TableCell>{row.page}</TableCell>
                        <TableCell align="right">{row.inputTokens}</TableCell>
                        <TableCell align="right">{row.inputCost.toFixed(6)}</TableCell>
                        <TableCell align="right">{row.outputTokens}</TableCell>
                        <TableCell align="right">{row.outputCost.toFixed(5)}</TableCell>
                        <TableCell align="right">{row.totalCost.toFixed(6)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box sx={{ mt: 4, bgcolor: '#f8f9fa', p: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom>Análisis de Costos Proyectados</Typography>
                
                <Stack spacing={2}>
                  <Typography>
                    <strong>Costo promedio por página:</strong> $0.000366 USD
                  </Typography>
                  
                  <Typography>
                    <strong>Proyección para 550,000 páginas:</strong>
                  </Typography>
                  
                  <Box component="ul" sx={{ pl: 2, mt: 1 }}>
                    <Typography component="li">
                      Costo total estimado: $201.30 USD
                    </Typography>
                    <Typography component="li">
                      Equivalente a: $4,116.59 MXN
                    </Typography>
                  </Box>

                  <Typography sx={{
                    mt: 2,
                    p: 2,
                    bgcolor: darkMode === 1 ? '#1a2744' : '#e3f2fd',
                    borderRadius: 1,
                    border: darkMode === 1 ? '1px solid #2c3e67' : '1px solid #90caf9',
                    color: darkMode === 1 ? 'white' : 'inherit'
                  }}>
                    <strong>Comparativa:</strong> El costo actual con OpenAI (incluyendo los 3 modelos de identificación,
                    descripción y transcripción) más $0.01 USD de Notable por página es de $208,187.98 USD
                  </Typography>
                </Stack>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte27FEB25;
