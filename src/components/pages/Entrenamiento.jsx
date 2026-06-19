import React from 'react';
import { Box, Typography, Link, Paper, Stack } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import BuildIcon from '@mui/icons-material/Build';
import TableChartIcon from '@mui/icons-material/TableChart';

const Entrenamiento = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Entrenamiento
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
              <Typography variant="h6">¿Qué es un Entrenamiento en OpenAI?</Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <SettingsIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography paragraph>
                OpenAI ofrece un método que permite al usuario indicarle a un modelo el tipo de respuestas esperadas dependiendo de la petición y prompt utilizado, a esto se le conoce como "Fine Tunning". Para más información se puede revisar la documentación oficial{' '}
                <Link href="https://platform.openai.com/docs/guides/fine-tuning" target="_blank" rel="noopener">
                  aquí
                </Link>
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mt: 4 }}>
            <BuildIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>¿Cómo se hace un entrenamiento?</Typography>
              <Typography paragraph>
                El proceso de entrenamiento es un tanto laborioso y principalmente se requiere de un modelo de OpenAI, puede ser cualquier versión siempre y cuando sea posible ser entrenado y un jsonl.
              </Typography>

              <Typography paragraph>
                <strong>JSONL:</strong> (JavaScript Object Notation Lines) es un formato de texto que se usa para almacenar y compartir datos. Es un formato estándar que se basa en la sintaxis de los objetos de JavaScript, a diferencia de un JSON la estructura de este se mantiene en una sola línea o renglón, por ejemplo:
              </Typography>

              <Box sx={{ bgcolor: 'grey.100', p: 2, borderRadius: 1, mb: 2, overflowX: 'auto' }}>
                <code>
                  {`{"messages": [{"role": "system", "content": "Prompt que se utiliza"}, {"role": "user", "content": "Petición o pregunta del usuario"}, {"role": "assistant", "content": "Respuesta esperada por parte del modelo o asistente"}]}`}
                </code>
              </Box>

              <Typography paragraph>
                Esta estructura es la misma que debe seguir nuestro proceso de entrenamiento, osea:
              </Typography>

              <ul>
                <li>Prompt a utilizar</li>
                <li>Petición, pregunta o entrada por parte del usuario</li>
                <li>Respuesta del asistente</li>
              </ul>

              <Typography paragraph>
                Ahora bien, para que un modelo haya "aprendido" lo suficiente para empezar a comportarse como se desea se necesitan mínimo 150 ejemplos, osea 150 jsonl para poder entrenar el modelo y los resultados sean notorios
              </Typography>

              <Typography paragraph sx={{ fontStyle: 'italic' }}>
                NOTA: Durante el periodo de desarrollo se liberó la posibilidad de entrenar mediante imágenes, osea que se podía adjuntar una imagen e indicar la respuesta deseada.
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ mt: 4 }}>
            <TableChartIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Proceso de entrenamiento</Typography>
              <Typography paragraph>
                Para nuestro proceso de entrenamiento primero se genera una tabla de excel en la cual cada columna representa un campo del jsonl, osea, Prompt, Datos de entrada y Respuesta esperada.
              </Typography>

              <Typography paragraph>
                He aquí un ejemplo:
              </Typography>

              <Typography paragraph>
                <Link 
                  href="https://docs.google.com/spreadsheets/d/1BrzZC5uzeI_DNnt-2bjfe-_SSSZu5OPMIPboLgHdCq0/edit?gid=0#gid=0" 
                  target="_blank" 
                  rel="noopener"
                >
                  Tabla de entrenamiento visual
                </Link>
              </Typography>

              <Typography paragraph>
                Ya teniendo este excel, se desarrolla un script en python que se encarga de extraer cada entrada y respuesta y la estructura en los diferentes jsonl.
              </Typography>

              <Typography paragraph>
                Y finalmente proseguimos a subir nuestro archivo con diferentes jsonl a la plataforma de OpenAI, seleccionamos nuestro modelo a entrenar y ya
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default Entrenamiento;
