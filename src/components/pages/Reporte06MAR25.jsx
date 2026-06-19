import React, {useContext} from 'react';
import { Box, Typography, Paper, Stack, List, ListItem, ListItemText } from '@mui/material';
import ApiIcon from '@mui/icons-material/Api';
import ArchitectureIcon from '@mui/icons-material/Architecture';
import StorageIcon from '@mui/icons-material/Storage';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte06MAR25 = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Reporte Ejecutivo - 06/MAR/25
      </Typography>

      {/* Sección de Modificaciones de API */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 800,
        width: '100%',
        margin: '0 auto',
        mb: 3
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
          ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
          : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)', 
          color: 'white' }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ApiIcon />
            <Typography variant="h6">Modificaciones de API</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se ha llevado a cabo una reestructuración completa de la arquitectura del proyecto API, 
            implementando las mejores prácticas de desarrollo y patrones de diseño modernos. 
            Este proceso de optimización se realizó siguiendo tres principios fundamentales:
          </Typography>

          <Box sx={{ 
            bgcolor: '#f0f9ff', 
            borderLeft: '4px solid #3b82f6',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <List>
              <ListItem>• Arquitectura en Capas: Implementación de una estructura jerárquica que separa claramente la lógica de negocio, el enrutamiento, los modelos de datos y la configuración del sistema.</ListItem>
              <ListItem>• Patrón MVC Adaptado: Adopción del patrón Modelo-Controlador específicamente optimizado para APIs RESTful, prescindiendo de la capa de Vista tradicional.</ListItem>
              <ListItem>• Arquitectura Modular: Organización del código en módulos independientes y cohesivos, facilitando el mantenimiento y la escalabilidad del sistema.</ListItem>
            </List>
          </Box>

          <Typography variant="subtitle1" fontWeight="medium" gutterBottom sx={{ mt: 3 }}>
            Nueva Estructura del Proyecto:
          </Typography>

          <Box sx={{ 
            bgcolor: '#f3f4f6',
            p: 2,
            borderRadius: 2,
            my: 2,
            fontFamily: 'monospace'
          }}>
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
{`fastapi_project/
│── .env                     # Punto de entrada de la API
│── main.py                  # Punto de entrada de la API
│── config.py                # Configuración de base de datos
│── database.py              # Manejador de conexión con aiomysql
│── temp/                    # Carpeta para archivos temporales 
│── images_portadas/         # Carpeta para guardar las imagenes de portada
│── models/
│   ├── user_model.py        # Definición del modelo de usuario
│── controllers/
│   ├── user_controller.py   # Lógica de negocio (CRUD de usuarios)
│── routes/
│   ├── user_routes.py       # Definición de rutas de la API
└── utils/`}
            </pre>
          </Box>

          <Typography variant="subtitle1" fontWeight="medium" gutterBottom sx={{ mt: 3 }}>
            Beneficios de la Nueva Arquitectura:
          </Typography>

          <Box sx={{ 
            bgcolor: '#f0f9ff', 
            borderLeft: '4px solid #3b82f6',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <List>
              <ListItem>✔ Organización Modular: Mejora significativa en la navegabilidad y mantenimiento del código, permitiendo localizar y modificar componentes específicos de manera eficiente.</ListItem>
              <ListItem>✔ Escalabilidad Optimizada: Facilita la incorporación de nuevas funcionalidades y servicios sin comprometer la integridad del sistema existente.</ListItem>
              <ListItem>✔ Separación de Responsabilidades: Clara delimitación de funciones para cada componente, reduciendo la complejidad y mejorando la mantenibilidad.</ListItem>
              <ListItem>✔ Reutilización de Componentes: Maximiza la eficiencia del desarrollo permitiendo la reutilización de controladores y modelos a través de diferentes rutas y servicios.</ListItem>
            </List>
          </Box>

          <Typography paragraph sx={{ mt: 2 }}>
            Para la implementación de esta nueva arquitectura, se seleccionó FastAPI como framework principal, 
            destacando por su rendimiento superior y su capacidad para generar documentación automática de API. 
            Esta elección estratégica facilita tanto el desarrollo como el mantenimiento a largo plazo del sistema.
          </Typography>

          <Typography paragraph>
            Adicionalmente, se ha migrado el sistema de conexión a base de datos a aiomysql, una solución 
            específicamente diseñada para entornos asincrónicos. Esta implementación, aunque técnicamente más 
            compleja que mysql-connector-python, proporciona beneficios significativos en términos de 
            rendimiento y concurrencia, permitiendo operaciones de base de datos no bloqueantes que optimizan 
            el rendimiento general del sistema.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};

export default Reporte06MAR25;
