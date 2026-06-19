import React, { useEffect } from 'react';
import { Typography, Box, Paper, Stack, Link, TableContainer, Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';
import QuizIcon from '@mui/icons-material/Quiz';
import PlaylistAddCheckCircleIcon from '@mui/icons-material/PlaylistAddCheckCircle';

const Mistral = () => {
    useEffect(() => {
        const resetScroll = () => {
            const mainElement = document.querySelector('main');
            if (mainElement) {
                mainElement.scrollTop = 0;
            }
        };

        resetScroll();
        setTimeout(resetScroll, 0);
        setTimeout(resetScroll, 100);
        window.addEventListener('load', resetScroll);
        
        return () => {
            window.removeEventListener('load', resetScroll);
        };
    }, []);

    return (
        <Box sx={{ 
            p: 3, 
            display: 'flex', 
            flexDirection: 'column',
        }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
                Análisis de Mistral OCR
            </Typography>

            <Paper elevation={3} sx={{ 
                p: 0, 
                borderRadius: 4, 
                overflow: 'hidden',
                maxWidth: 800,
                width: '100%',
                margin: '0 auto'
            }}>
                {/* Encabezado */}
                <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Box>
                            <Typography variant="h6">Evaluación y Resultados</Typography>
                            <Typography variant="subtitle2">Modelo mistral-ocr-2503-completion</Typography>
                        </Box>
                    </Stack>
                </Box>

                {/* Introducción */}
                <Box sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="flex-start" spacing={2}>
                        <QuizIcon sx={{ color: '#4070F4' }} />
                        <Box>
                            <Typography variant="h6" gutterBottom>Descripción General</Typography>
                            <Typography paragraph>
                                Mistral es una plataforma especializada en servicios de Inteligencia Artificial, con un enfoque particular en el procesamiento de Reconocimiento Óptico de Caracteres (OCR). Su principal diferenciador es la capacidad de procesar con alta precisión elementos textuales que otras herramientas, como Tesseract, suelen interpretar de manera incompleta o imprecisa.
                            </Typography>
                            <Typography paragraph>
                                Para la evaluación del servicio, se realizó un análisis exhaustivo utilizando un conjunto de 10 imágenes del acervo de BARPE. Estas imágenes presentan características técnicas específicas, incluyendo estructuras complejas y una resolución estándar de 300 DPI, disponibles para su consulta{' '}
                                <Link href="https://drive.google.com/drive/folders/11xvXEClyJYJYZ5eGfYoALKTnxy5ohBLY?usp=drive_link" target="_blank" rel="noopener noreferrer">
                                    aquí
                                </Link>.
                            </Typography>
                        </Box>
                    </Stack>
                </Box>

                {/* Metodología */}
                <Box sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="flex-start" spacing={2}>
                        <QuizIcon sx={{ color: '#4070F4' }} />
                        <Box>
                            <Typography variant="h6" gutterBottom>Implementación Técnica</Typography>
                            <Typography paragraph>
                                En la implementación se utilizaron dos componentes fundamentales:
                                <ul>
                                    <li>El modelo más reciente "mistral-ocr-2503-completion" para el procesamiento de texto</li>
                                    <li>La herramienta ImageURLChunk del SDK de Mistral, que optimiza el procesamiento mediante el fraccionamiento inteligente de imágenes</li>
                                </ul>
                            </Typography>
                        </Box>
                    </Stack>
                </Box>

                {/* Resultados */}
                <Box sx={{ p: 3 }}>
                    <Stack direction="row" alignItems="flex-start" spacing={2}>
                        <PlaylistAddCheckCircleIcon sx={{ color: '#4070F4' }} />
                        <Box>
                            <Typography variant="h6" gutterBottom>Resultados del Análisis</Typography>
                            
                            <TableContainer component={Paper} sx={{ mb: 2 }}>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Página</TableCell>
                                            <TableCell>Calificación</TableCell>
                                            <TableCell>Observaciones</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {[
                                            { page: '9', score: '9.8/10', obs: 'Errores en algunas palabras' },
                                            { page: '10', score: '9.9/10', obs: 'Errores en algunas palabras' },
                                            { page: '20', score: '10/10', obs: 'Perfecto' },
                                            { page: '21', score: '9.5/10', obs: 'Notaciones matemáticas o lógica modal' },
                                            { page: '23', score: '10/10', obs: 'Perfecto' },
                                            { page: '50', score: '9/10', obs: 'Falla de orden' },
                                            { page: '51', score: '9/10', obs: 'Falla orden y notaciones matemáticas' },
                                            { page: '56', score: '9.5/10', obs: 'Notaciones matemáticas o lógica modal' },
                                            { page: '57', score: '9.5/10', obs: 'Notaciones matemáticas o lógica modal' },
                                            { page: '62', score: '9.5/10', obs: 'Notaciones matemáticas o lógica modal' }
                                        ].map((row) => (
                                            <TableRow key={row.page}>
                                                <TableCell>{row.page}</TableCell>
                                                <TableCell>{row.score}</TableCell>
                                                <TableCell>{row.obs}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                                Observaciones Técnicas
                            </Typography>
                            <Typography paragraph>
                                Las variaciones en la precisión de la transcripción pueden atribuirse principalmente a las características inherentes de las imágenes escaneadas. Se identificaron dos patrones específicos en el procesamiento:
                            </Typography>

                            <Typography variant="subtitle2" gutterBottom>
                                Elementos de Notación Especial:
                            </Typography>
                            <ul>
                                <li><strong>![img-0.jpeg]</strong>: Identificador de imagen insertada. Este marcador no afecta la integridad del contenido textual ni impacta en las búsquedas semánticas posteriores.</li>
                                <li><strong>$\square$</strong>: Representación de elementos gráficos cuadrados en el texto. Similar al caso anterior, no compromete la coherencia del contenido.</li>
                            </ul>

                            <Typography variant="h6" gutterBottom>Resultados del Análisis</Typography>
                            <Typography paragraph>
                                Los resultados del procesamiento OCR pueden consultarse en detalle{' '}
                                <Link href="https://drive.google.com/drive/folders/1hN788CJMBsU6HM-gDF7xAFxlIKW8bXFS?usp=drive_link" target="_blank" rel="noopener noreferrer">
                                    aquí
                                </Link>.
                            </Typography>
                        </Box>
                    </Stack>
                </Box>

                {/* Precios */}
                <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
                    <Stack direction="row" alignItems="flex-start" spacing={2}>
                        <PlaylistAddCheckCircleIcon sx={{ color: '#4070F4' }} />
                        <Box>
                            <Typography variant="h6" gutterBottom>Análisis de Costos</Typography>
                            
                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                                Análisis de Costos
                            </Typography>
                            <Typography paragraph>
                                Según la documentación proporcionada por{' '}
                                <Link href="https://www.datacamp.com/tutorial/mistral-ocr#mistral-ocr-pricing-and-limits-%3Cspan" target="_blank" rel="noopener noreferrer">
                                    DataCamp
                                </Link>, la estructura de costos se define de la siguiente manera:
                            </Typography>

                            <Typography paragraph>
                                Para un volumen de 540,000 páginas:
                                <ul>
                                    <li>Costo unitario: $0.001 USD por página</li>
                                    <li>Costo total estimado: $540.00 USD (aproximadamente $10,851.51 MXN)</li>
                                </ul>
                                En comparación, el procesamiento equivalente utilizando Gemini se estima en $4,116.59 MXN.
                            </Typography>

                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, color: '#4070F4' }}>
                                Consideraciones Principales
                            </Typography>
                            <Typography paragraph>
                                La principal área de oportunidad identificada se relaciona con el ordenamiento de las estructuras textuales, lo cual podría impactar en la coherencia lógica del texto durante su almacenamiento vectorial. Este aspecto requiere consideración especial en la fase de implementación.
                            </Typography>
                        </Box>
                    </Stack>
                </Box>
            </Paper>
        </Box>
    );
};

export default Mistral;
