import React, { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Paper,
  Container
} from '@mui/material';

const CohereEmbedding = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  const generateEmbedding = async () => {
    try {
      const response = await fetch('https://api.cohere.ai/v1/embed', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.REACT_APP_COHERE_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          texts: [text],
          model: 'embed-multilingual-v3.0',
          input_type: 'search_query'
        })
      });

      const data = await response.json();
      setResult(data.embeddings[0]);
    } catch (error) {
      console.error('Error:', error);
      setResult('Error al generar el embedding');
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Ejemplo de Embedding con Cohere
        </Typography>
        
        <Typography variant="body1" sx={{ mb: 3 }}>
          Este es un ejemplo simple de cómo generar embeddings utilizando la API de Cohere.
          Ingresa un texto y observa su representación vectorial.
        </Typography>

        <TextField
          fullWidth
          multiline
          rows={4}
          variant="outlined"
          label="Ingresa un texto"
          value={text}
          onChange={(e) => setText(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button 
          variant="contained" 
          onClick={generateEmbedding}
          sx={{ mb: 3 }}
        >
          Generar Embedding
        </Button>

        {result && (
          <Paper elevation={3} sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Resultado:
            </Typography>
            <Box 
              sx={{ 
                maxHeight: '200px', 
                overflow: 'auto',
                backgroundColor: '#f5f5f5',
                p: 2,
                borderRadius: 1
              }}
            >
              <pre>{JSON.stringify(result, null, 2)}</pre>
            </Box>
          </Paper>
        )}
      </Box>
    </Container>
  );
};

export default CohereEmbedding; 