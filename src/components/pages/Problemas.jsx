import React from 'react';
import { Typography, Paper, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  margin: theme.spacing(3),
  backgroundColor: '#f5f5f5',
}));

const CodeBlock = styled('pre')(({ theme }) => ({
  backgroundColor: '#2d2d2d',
  color: '#fff',
  padding: theme.spacing(2),
  borderRadius: theme.spacing(1),
  overflowX: 'auto',
  '& code': {
    fontFamily: 'monospace',
  },
}));

const Problemas = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Problemas Comunes y Soluciones
      </Typography>

      <StyledPaper elevation={3}>
        <Typography variant="h5" gutterBottom color="primary">
          Problema con npm run build
        </Typography>

        <Typography variant="body1" paragraph>
          En ocasiones, el comando <code>npm run build</code> puede tardar demasiado tiempo cuando se ejecuta directamente en el servidor. 
          Esto puede deberse a limitaciones de recursos o problemas de conectividad.
        </Typography>

        <Typography variant="h6" gutterBottom color="primary">
          Solución Recomendada:
        </Typography>

        <Typography variant="body1" paragraph>
          La mejor práctica es realizar el build en tu entorno local y subir la carpeta build al repositorio. Sigue estos pasos:
        </Typography>

        <ol>
          <Typography component="li" paragraph>
            En tu entorno local, ejecuta:
            <CodeBlock>
              <code>npm run build</code>
            </CodeBlock>
          </Typography>

          <Typography component="li" paragraph>
            Sube la carpeta build generada a tu repositorio Git:
            <CodeBlock>
              <code>
                git add build/{'\n'}
                git commit -m "Add production build"{'\n'}
                git push
              </code>
            </CodeBlock>
          </Typography>

          <Typography component="li" paragraph>
            En el servidor, actualiza el repositorio:
            <CodeBlock>
              <code>
                git pull
              </code>
            </CodeBlock>
          </Typography>

          <Typography component="li" paragraph>
            Reinicia el servicio de PM2:
            <CodeBlock>
              <code>
                pm2 restart all
              </code>
            </CodeBlock>
          </Typography>
        </ol>

        <Typography variant="body1" paragraph>
          Esta solución es más eficiente ya que:
        </Typography>

        <ul>
          <Typography component="li" paragraph>
            • Aprovecha los recursos de tu máquina local para el build
          </Typography>
          <Typography component="li" paragraph>
            • Reduce el tiempo de despliegue en el servidor
          </Typography>
          <Typography component="li" paragraph>
            • Minimiza el riesgo de errores durante el proceso de build en el servidor
          </Typography>
        </ul>
      </StyledPaper>
    </Box>
  );
};

export default Problemas; 