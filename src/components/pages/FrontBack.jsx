import React from 'react';
import { Typography, Box, Paper, Stack } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import BuildIcon from '@mui/icons-material/Build';
import WebIcon from '@mui/icons-material/Web';
import TerminalIcon from '@mui/icons-material/Terminal';

const FrontBack = () => {
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Instalación Backend y Frontend con PM2
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        {/* Backend Section */}
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <StorageIcon />
            <Typography variant="h6">Instalación del Backend (Node.js)</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <TerminalIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Pasos para el Backend:</Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                fontFamily: 'monospace',
                mb: 2
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  1. Clonar el repositorio:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50' }}>
                  $ git clone [URL_REPOSITORIO_BACKEND]
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, mt: 2 }}>
                  2. Instalar dependencias:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50' }}>
                  $ cd [CARPETA_BACKEND]<br />
                  $ npm install
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, mt: 2 }}>
                  3. Instalar PM2 globalmente:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50' }}>
                  $ npm install pm2 -g
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, mt: 2 }}>
                  4. Iniciar con PM2:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50' }}>
                  $ pm2 start app.js --name "backend-app"
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* Frontend Section */}
        <Box sx={{ p: 3, background: 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <WebIcon />
            <Typography variant="h6">Instalación del Frontend (React)</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <BuildIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Pasos para el Frontend:</Typography>
              <Box sx={{ 
                bgcolor: '#f8f9fa', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                fontFamily: 'monospace',
                mb: 2
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  1. Clonar e instalar:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50' }}>
                  $ git clone [URL_REPOSITORIO_FRONTEND]<br />
                  $ cd [CARPETA_FRONTEND]<br />
                  $ npm install
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, mt: 2 }}>
                  2. Construir la aplicación:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50' }}>
                  $ npm run build
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, mt: 2 }}>
                  3. Crear server.js:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50', whiteSpace: 'pre-wrap' }}>
                  {`const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'build')));

app.get('/*', function (req, res) {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);`}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1, mt: 2 }}>
                  4. Iniciar con PM2:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50' }}>
                  $ pm2 start server.js --name "frontend-app"
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>

        {/* PM2 Commands Section */}
        <Box sx={{ p: 3, bgcolor: '#f8f9fa' }}>
          <Stack direction="row" alignItems="flex-start" spacing={2}>
            <CodeIcon sx={{ color: '#4070F4' }} />
            <Box>
              <Typography variant="h6" gutterBottom>Comandos útiles de PM2</Typography>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 2, 
                borderRadius: 2, 
                border: '1px solid #e0e0e0',
                fontFamily: 'monospace'
              }}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Ver lista de aplicaciones:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50', mb: 2 }}>
                  $ pm2 list
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Monitorear aplicaciones:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50', mb: 2 }}>
                  $ pm2 monit
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Reiniciar aplicaciones:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50', mb: 2 }}>
                  $ pm2 restart [app-name]
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Ver logs:
                </Typography>
                <Typography variant="body2" sx={{ ml: 2, color: '#2c3e50' }}>
                  $ pm2 logs [app-name]
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
};

export default FrontBack; 