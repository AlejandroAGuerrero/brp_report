import React, { useState, useContext } from 'react';
import { 
  Typography, 
  Box, 
  Paper, 
  Stack,
  Chip,
  IconButton,
  Modal,
  Button
} from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const RerankService = () => {
  const { darkMode } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  
  const features = [
    {
      title: "Paso 1: Preparación del Sistema",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: ["El sistema se conecta con dos herramientas principales: Pinecone (una biblioteca digital especial) y Cohere (un asistente que ayuda a entender el lenguaje humano)."]
    },
    {
      title: "Paso 2: Recepción de tu Pregunta",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: ["Cuando escribes una pregunta, el sistema la recibe y se prepara para buscar la mejor respuesta posible."]
    },
    {
      title: "Paso 3: Traducción Inteligente",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: ["Tu pregunta se traduce a un 'lenguaje especial' que las computadoras pueden entender mejor, como si tradujéramos del español al inglés, pero en este caso es a números que representan el significado de tus palabras."]
    },
    {
      title: "Paso 4: Búsqueda en la Biblioteca Digital",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: ["El sistema busca en diferentes secciones de la biblioteca digital (llamadas 'namespaces'). Cada sección puede contener diferentes tipos de documentos, como libros, artículos o documentos técnicos."]
    },
    {
      title: "Paso 5: Mejora de Resultados con Rerank",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: ["Si activaste la opción de 'rerank', el sistema revisa dos veces los resultados. Es como si primero encontrara 10 libros y luego los ordenara del más útil al menos útil para tu pregunta."]
    },
    {
      title: "Paso 6: Organización de la Información",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: ["Por cada documento encontrado, el sistema prepara un resumen con información importante: el título del libro, el autor, la página donde se encontró la información y el fragmento de texto relevante."]
    },
    {
      title: "Paso 7: Presentación Final",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: ["Finalmente, todos los resultados se ordenan por relevancia (qué tan bien responden a tu pregunta) y se te muestran de una manera fácil de entender."]
    },
    {
      title: "Ver Implementación",
      icon: <CodeIcon sx={{ color: '#4070F4' }} />,
      content: [
        <Button 
          key="ver-codigo"
          onClick={() => setOpen(true)}
          startIcon={<CodeIcon />}
          sx={{ textTransform: 'none' }}
        >
          Ver código del servicio
        </Button>
      ]
    }
  ];

  const codeExample = `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Dict, Union
import cohere
from pinecone import Pinecone
import time
from datetime import datetime
import os
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Vector Search API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SearchRequest(BaseModel):
    query: str
    namespace: Optional[str] = None
    top_k: int = 2
    operation: int
    use_rerank: bool = False
    rerank_top_k: Optional[int] = None
    text_limit: Optional[int] = None  # Nuevo campo para controlar el límite de texto

class SearchResponse(BaseModel):
    query: str
    results: List[Dict]
    timestamp: str
    operation: int

class VectorSearcher:
    def __init__(self):
        self.pc = Pinecone(api_key="")
        self.co = cohere.Client("kM")
        self.index = self.pc.Index("barpe-art")

    def realizar_busqueda(self, query_text: str, namespace: str, top_k: int = 2, use_rerank: bool = False, 
                         rerank_top_k: Optional[int] = None, text_limit: Optional[int] = None):
        print(f"Realizando búsqueda con namespace: {namespace}")  # Debug log
        
        query_embedding = self.co.embed(
            texts=[query_text],
            model="embed-multilingual-v3.0",
            input_type="search_query"
        ).embeddings[0]

        search_top_k = rerank_top_k or top_k * 3 if use_rerank else top_k

        if use_rerank:
            results = self.index.query(
                vector=query_embedding,
                top_k=search_top_k,
                include_metadata=True,
                namespace=namespace,
                hybrid_config={"query": query_text}
            )
        else:
            results = self.index.query(
                vector=query_embedding,
                top_k=search_top_k,
                include_metadata=True,
                namespace=namespace
            )
        
        print(f"Resultados encontrados: {len(results.matches)}")  # Debug log
        if results.matches:
            print(f"Primer resultado namespace: {results.matches[0].namespace}")  # Debug log
        
        return self._format_results(results.matches, text_limit)

    def buscar_en_todos_namespaces(self, query_text: str, top_k: int = 2, use_rerank: bool = False, 
                                  rerank_top_k: Optional[int] = None, text_limit: Optional[int] = None):
        namespaces = self.verificar_namespaces()
        print(f"Namespaces encontrados: {namespaces}")
        
        if not namespaces:
            return []

        query_embedding = self.co.embed(
            texts=[query_text],
            model="embed-multilingual-v3.0",
            input_type="search_query"
        ).embeddings[0]

        todos_los_resultados = []
        
        for namespace in namespaces:
            print(f"Buscando en namespace: {namespace}")
            search_top_k = rerank_top_k or top_k * 3 if use_rerank else top_k
            
            if use_rerank:
                results = self.index.query(
                    vector=query_embedding,
                    top_k=search_top_k,
                    include_metadata=True,
                    namespace=namespace,
                    hybrid_config={"query": query_text}
                )
            else:
                results = self.index.query(
                    vector=query_embedding,
                    top_k=search_top_k,
                    include_metadata=True,
                    namespace=namespace
                )
            
            # Asignamos explícitamente el namespace actual a cada resultado
            for match in results.matches:
                match._namespace = namespace  # Asignamos el namespace actual
            
            formatted_results = self._format_results(results.matches, text_limit)
            todos_los_resultados.extend(formatted_results)

        todos_los_resultados.sort(key=lambda x: x['score'], reverse=True)
        return todos_los_resultados[:top_k]

    def verificar_namespaces(self):
        stats = self.index.describe_index_stats()
        return list(stats.namespaces.keys())

    def _format_results(self, matches, text_limit: Optional[int] = None):
        formatted_results = []
        for match in matches:
            text = match.metadata.get('text', 'No disponible')
            if text_limit is not None:
                text = text[:text_limit] + "..." if len(text) > text_limit else text
            
            # Usamos el namespace asignado o el del match si existe
            current_namespace = getattr(match, '_namespace', None) or match.namespace or 'No disponible'
            
            formatted_results.append({
                "score": round(match.score, 4),
                "namespace": current_namespace,
                "metadata": {
                    "nombre_libro": match.metadata.get('nombre_libro', 'No disponible'),
                    "fecha_insercion": match.metadata.get('insertion_date', 'No disponible'),
                    "nombre_archivo": match.metadata.get('filename', 'No disponible'),
                    "longitud_documento": match.metadata.get('document_length', 'No disponible'),
                    "vector_id": match.metadata.get('vector_id', 'No disponible'),
                    "texto": text,
                    "autor": match.metadata.get('autor', 'No disponible'),
                    "numero_pagina": match.metadata.get('numero_pagina', 'No disponible'),
                    "id_libro": match.metadata.get('id_libro', 'No disponible')
                }
            })
        return formatted_results

# Instancia global del buscador
searcher = VectorSearcher()

@app.post("/search", response_model=SearchResponse)
async def search(request: SearchRequest):
    try:
        if not request.query.strip():
            raise HTTPException(status_code=400, detail="La consulta no puede estar vacía")
            
        results = []
        if request.operation == 1:
            if not request.namespace:
                raise HTTPException(status_code=400, detail="Se requiere un namespace para esta operación")
            results = searcher.realizar_busqueda(
                request.query, 
                request.namespace, 
                request.top_k,
                request.use_rerank,
                request.rerank_top_k,
                request.text_limit
            )
        elif request.operation == 2:
            results = searcher.buscar_en_todos_namespaces(
                request.query, 
                request.top_k,
                request.use_rerank,
                request.rerank_top_k,
                request.text_limit
            )
        elif request.operation == 3:
            results = {"namespaces": searcher.verificar_namespaces()}
        else:
            raise HTTPException(status_code=400, detail="Operación no válida")

        return SearchResponse(
            query=request.query,
            results=results,
            timestamp=datetime.now().isoformat(),
            operation=request.operation
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)`; // Mantener el código Python original aquí

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Servicio de Búsqueda Inteligente
      </Typography>

      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',  
          color: 'white' }}>
          <Stack direction="row" spacing={1}>
            <Chip label="Búsqueda" sx={{ bgcolor: '#E8FFF3', color: '#1A7F5A' }} />
            <Chip label="Rerank" sx={{ bgcolor: '#F3E8FF', color: '#7F1A7A' }} />
            <Chip label="Cohere" sx={{ bgcolor: '#e6ee9c', color: '#7F1A1A' }} />
            <Chip label="Pinecone" sx={{ bgcolor: '#82b1ff', color: '#7F1A1A' }} />
            <Chip label="Python" sx={{ bgcolor: '#e6ee9c', color: '#7F1A1A' }} />
            <Chip label="Cursor" sx={{ bgcolor: '#ffab91', color: '#7F1A1A' }} />
          </Stack>
        </Box>

        {features.map((feature, index) => (
          <Box key={index} sx={{ p: 3, borderBottom: '1px solid #eee' }}>
            <Stack direction="row" alignItems="flex-start" spacing={2}>
              {feature.icon}
              <Box>
                <Typography variant="h6" gutterBottom>{feature.title}</Typography>
                <Stack spacing={1}>
                  {feature.content.map((item, i) => (
                    <Typography key={i}>{item}</Typography>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Box>
        ))}
      </Paper>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Paper sx={{ 
          p: 3, 
          maxWidth: '80vw', 
          maxHeight: '80vh', 
          overflow: 'auto',
          bgcolor: '#ffffff'
        }}>
          <Typography variant="h6" gutterBottom>
            Implementación del Código
          </Typography>
          <SyntaxHighlighter language="python" style={atomDark}>
            {codeExample}
          </SyntaxHighlighter>
          <Button 
            variant="contained" 
            onClick={() => setOpen(false)}
            sx={{ mt: 2 }}
          >
            Cerrar
          </Button>
        </Paper>
      </Modal>
    </Box>
  );
};

export default RerankService; 