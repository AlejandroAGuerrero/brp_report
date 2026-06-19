# Implementación del Modo Oscuro

Este documento explica cómo implementar el modo oscuro en nuevos componentes en la aplicación BARPE.

## Métodos de implementación

Hay dos formas principales de implementar el modo oscuro en tus componentes:

### 1. Usando el hook `useThemeContext`

Este es el método recomendado para componentes nuevos:

```jsx
import React from 'react';
import { Box, Typography } from '@mui/material';
import { useThemeContext } from '../../context/ThemeContext';

const MiNuevoComponente = () => {
  // Obtenemos los valores del tema
  const { darkMode, themeColors } = useThemeContext();
  
  return (
    <Box sx={{ 
      backgroundColor: themeColors.paper,
      color: themeColors.text,
      p: 3
    }}>
      <Typography variant="h5" sx={{ color: themeColors.text }}>
        Mi Componente
      </Typography>
      
      {/* Uso de colores condicionalmente basado en darkMode */}
      <Box sx={{ 
        bgcolor: darkMode === 1 ? '#333' : '#f5f7ff',
        p: 2,
        borderRadius: 2
      }}>
        Contenido del componente
      </Box>
    </Box>
  );
};

export default MiNuevoComponente;
```

### 2. Usando CSS global con clases darkMode

Este método es útil para componentes que ya existen y necesitan adaptarse:

1. Añade estilos para tus componentes en `src/styles/darkMode.css`:

```css
/* En src/styles/darkMode.css */
body.dark-mode .MiComponente-container {
  background-color: #2c2c2c;
  color: #e0e0e0;
}

body.dark-mode .MiComponente-card {
  background-color: #333;
  border-color: #444;
}
```

2. Usa estas clases en tu componente:

```jsx
import React from 'react';
import './MiComponente.css';

const MiComponente = () => {
  return (
    <div className="MiComponente-container">
      <div className="MiComponente-card">
        Contenido del componente
      </div>
    </div>
  );
};

export default MiComponente;
```

## Colores disponibles en `themeColors`

El objeto `themeColors` contiene los siguientes valores predefinidos:

```jsx
const themeColors = {
  // Colores primarios
  primary: darkMode === 1 ? '#90caf9' : '#4070F4',
  secondary: darkMode === 1 ? '#ce93d8' : '#6E8EF7',
  
  // Fondos
  background: darkMode === 1 ? '#121212' : '#ffffff',
  paper: darkMode === 1 ? '#1e1e1e' : '#ffffff',
  cardHeader: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
  
  // Elementos
  divider: darkMode === 1 ? '#444' : '#bbdefb',
  chip: darkMode === 1 ? '#333' : '#e3f2fd',
  progressBg: darkMode === 1 ? '#333' : '#e0e0e0',
  avatar: darkMode === 1 ? '#1e2a3a' : '#f0f8ff',
  
  // Textos
  text: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
  subtext: darkMode === 1 ? '#bdbdbd' : '#546e7a',
  
  // Gradientes
  gradient: darkMode === 1 
    ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
    : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)'
};
```

## Componentes Material-UI comunes

Para componentes de Material-UI como `Card`, `Tabs`, `Avatar`, etc., usa estilos condicionales:

### Ejemplo para Tabs:

```jsx
<Tabs 
  value={activeTab} 
  onChange={handleTabChange} 
  variant="fullWidth" 
  sx={{ 
    borderBottom: 1, 
    borderColor: 'divider',
    bgcolor: darkMode === 1 ? '#2c2c2c' : '#f5f7ff'
  }}
>
  <Tab 
    icon={<SomeIcon />} 
    label="Pestaña 1" 
    sx={{ 
      fontWeight: 'bold',
      color: darkMode === 1 ? '#bdbdbd' : 'inherit',
      '&.Mui-selected': { color: darkMode === 1 ? '#90caf9' : '#4070F4' } 
    }} 
  />
</Tabs>
```

### Ejemplo para Cards:

```jsx
<Card elevation={3} sx={{ 
  height: '100%',
  borderRadius: 3,
  bgcolor: darkMode === 1 ? '#2c2c2c' : '#ffffff',
  '&:hover': {
    transform: 'translateY(-5px)'
  }
}}>
  <CardHeader
    avatar={
      <Avatar sx={{ 
        bgcolor: darkMode === 1 ? '#1e2a3a' : '#f0f8ff' 
      }}>
        <SomeIcon sx={{ 
          color: darkMode === 1 ? '#90caf9' : '#1565C0' 
        }}/>
      </Avatar>
    }
    title={<Typography variant="h6">Título</Typography>}
    subheader="Subtítulo"
    sx={{ 
      bgcolor: darkMode === 1 ? '#1e2a3a' : '#e3f2fd',
      borderBottom: `1px solid ${darkMode === 1 ? '#444' : '#bbdefb'}`
    }}
  />
  <CardContent>
    {/* Contenido de la tarjeta */}
  </CardContent>
</Card>
```

## Pautas Generales

1. **Consistencia**: Usa los colores de `themeColors` siempre que sea posible.
2. **Accesibilidad**: Asegúrate de que el contraste sea suficiente en ambos modos.
3. **Transiciones**: Las transiciones están configuradas globalmente para cambios suaves.
4. **Pruebas**: Siempre prueba tus componentes en ambos modos. 