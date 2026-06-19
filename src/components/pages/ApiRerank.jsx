import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const ApiRerank = () => {
  const commands = {
    prerequisites: `sudo apt update
sudo apt install python3-venv python3-full`,
    
    virtualEnv: `# Ir al directorio del proyecto
cd /var/www/html/rerank-service

# Crear entorno virtual
python3 -m venv venv

# Activar entorno virtual
source venv/bin/activate

# Instalar dependencias
pip install fastapi uvicorn cohere pinecone-client pydantic`,
    
    testing: `# Ejecutar directamente para verificar errores
python rerank_searcher.py

# O con uvicorn
uvicorn rerank_searcher:app --host 0.0.0.0 --port 8000`,
    
    pm2Setup: `# Instalar Node.js si no está instalado
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install nodejs

# Instalar PM2
sudo npm install -g pm2

# Crear directorio para logs
mkdir -p /var/www/html/rerank-service/logs

# Iniciar con PM2
pm2 start rerank_searcher.py \\
--name rerank-searcher \\
--interpreter /var/www/html/rerank-service/venv/bin/python \\
--log /var/www/html/rerank-service/logs/rerank-searcher.log \\
--time`,
    
    pm2Commands: `# Ver estado de los procesos
pm2 status

# Ver logs
pm2 logs rerank-searcher

# Reiniciar el proceso
pm2 restart rerank-searcher

# Detener el proceso
pm2 stop rerank-searcher

# Eliminar el proceso de PM2
pm2 delete rerank-searcher

# Configurar inicio automático
pm2 startup
pm2 save`,
    
    apiTest: `# Ejemplo de petición con curl
curl -X POST "http://localhost:8000/search" \\
     -H "Content-Type: application/json" \\
     -d '{"query": "test", "namespace": "test", "top_k": 2, "operation": 1}'`
  };

  return (
    <Box sx={{ p: 3, maxWidth: '1200px', margin: '0 auto' }}>
      <Typography variant="h4" gutterBottom>
        Instrucciones para instalar y ejecutar rerank-searcher en Ubuntu
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          1. INSTALACIÓN DE REQUISITOS PREVIOS
        </Typography>
        <SyntaxHighlighter language="bash" style={atomDark}>
          {commands.prerequisites}
        </SyntaxHighlighter>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          2. CREAR Y CONFIGURAR ENTORNO VIRTUAL
        </Typography>
        <SyntaxHighlighter language="bash" style={atomDark}>
          {commands.virtualEnv}
        </SyntaxHighlighter>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          3. PROBAR EL SCRIPT
        </Typography>
        <SyntaxHighlighter language="bash" style={atomDark}>
          {commands.testing}
        </SyntaxHighlighter>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          4. CONFIGURAR PM2
        </Typography>
        <SyntaxHighlighter language="bash" style={atomDark}>
          {commands.pm2Setup}
        </SyntaxHighlighter>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          5. COMANDOS ÚTILES DE PM2
        </Typography>
        <SyntaxHighlighter language="bash" style={atomDark}>
          {commands.pm2Commands}
        </SyntaxHighlighter>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          6. NOTAS IMPORTANTES
        </Typography>
        <Typography component="div">
          <ul>
            <li>La API estará disponible en http://tu-ip:8000</li>
            <li>Documentación de la API en http://tu-ip:8000/docs</li>
            <li>Verificar que las API keys de Cohere y Pinecone sean válidas</li>
            <li>Para desactivar el entorno virtual: deactivate</li>
          </ul>
        </Typography>
      </Paper>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          7. PRUEBA DE LA API
        </Typography>
        <SyntaxHighlighter language="bash" style={atomDark}>
          {commands.apiTest}
        </SyntaxHighlighter>
      </Paper>
    </Box>
  );
};

export default ApiRerank; 