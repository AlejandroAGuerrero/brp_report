import React from 'react';
import { 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  Avatar,
  Box,
  IconButton,
  Paper
} from '@mui/material';
import { 
  LinkedIn as LinkedInIcon, 
  Email as EmailIcon, 
  GitHub as GitHubIcon,
  Code as CodeIcon,
  EmojiEvents as CrownIcon,
  SupervisorAccount as SupervisorIcon
} from '@mui/icons-material';
import ScrollToTop from '../ScrollToTop';

const Equipo = () => {
  // Separar miembros en líderes y desarrolladores
  const lideres = [
    {
      nombre: "Juan Ricardo Pérez Escamilla Costas",
      cargo: "Director de Proyecto",
      descripcion: "Especialista en gestión estratégica y desarrollo de negocios.",
      imagen: "/images/equipo/JRP-Ghibli.png"
    },
    {
      nombre: "Carlos Pérez",
      cargo: "Director de Proyecto",
      descripcion: "Especialista en gestión de equipos con más de 8 años de experiencia.",
      imagen: "/images/equipo/Carlos-Ghibli.jpg"
    },
    {
      nombre: "Consuelo Saizar Guerrero",
      cargo: "Experta en Escritura y Editora",
      descripcion: "Experta en optimización de procesos y gestión de recursos.",
      imagen: "/images/equipo/Consuelo-Ghibli.png"
    },
    {
      nombre: "Julia de la Fuente",
      cargo: "Experta en Escritura y Editora",
      descripcion: "Especialista en transformación digital y nuevas tecnologías.",
      imagen: "/images/equipo/Julia-Ghibli.png"
    }
  ];

  // Nuevos supervisores
  const supervisores = [
    {
      nombre: "Karina Trejo",
      cargo: "Supervisora del Proyecto",
      descripcion: "Experto en desarrollo frontend y arquitectura de software.",
      imagen: "/images/equipo/Karina-Ghibli.jpg"
    },
    {
      nombre: "Antonio Delgado",
      cargo: "Supervisor del Proyecto",
      descripcion: "Especialista en gestión de productos digitales y UX.",
      imagen: "/images/equipo/Antonio-Ghibli.png"
    },
    {
      nombre: "Juan Mena",
      cargo: "Supervisor de Procesos",
      imagen: "/images/equipo/JuanMena-Ghibli.jpg"
    }
  ];

  const desarrolladores = [
    {
      nombre: "Marco Antonio Vazquez",
      cargo: "Desarrollador Web",
      descripcion: "Especialista en desarrollo web y automatizaciones.",
      imagen: "/images/equipo/Marco-Ghibli.jpg"
    },
    {
      nombre: "Cristhian Lara",
      cargo: "Desarrollador Web",
      descripcion: "Especialista en desarrollo web.",
      imagen: "/images/equipo/Cristhian-Ghibli.png"
    },
    {
      nombre: "Anibal Gonzalez",
      cargo: "Desarrollador Web",
      descripcion: "Especialista en desarrollo web e IA.",
      imagen: "/images/equipo/Anibal-Ghibli.png"
    }
  ];

  // Estilo de las tarjetas
  const cardStyle = {
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column',
    borderRadius: '0.5rem',
    overflow: 'hidden',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'scale(1.05)'
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Sección de Líderes */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          mb: 4, 
          borderRadius: '0.5rem', 
          bgcolor: '#f9fafb' 
        }}
      >
        <ScrollToTop />
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <CrownIcon sx={{ color: '#f9a825', mr: 1, fontSize: 28 }} />
          <Typography variant="h4" component="h2" fontWeight="bold">
            Líderes de Proyecto
          </Typography>
        </Box>
        
        <Grid container spacing={3}>
          {lideres.map((lider, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={cardStyle}>
                <Box 
                  sx={{ 
                    height: '6rem', 
                    background: 'linear-gradient(90deg, #2563eb 0%, #4f46e5 100%)'
                  }}
                />
                <CardContent 
                  sx={{ 
                    flexGrow: 1, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    position: 'relative',
                    pt: 8,
                    pb: 3
                  }}
                >
                  <Avatar 
                    sx={{ 
                      width: 96, 
                      height: 96, 
                      position: 'absolute',
                      top: -48,
                      border: '4px solid white',
                      bgcolor: '#d1d5db'
                    }}
                    src={lider.imagen}
                  >
                    {lider.nombre.charAt(0)}
                  </Avatar>
                  <Typography variant="h6" component="h3" align="center" fontWeight="bold">
                    {lider.nombre}
                  </Typography>
                  <Typography color="textSecondary" gutterBottom align="center">
                    {lider.cargo}
                  </Typography>
                  <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 1 }}>
                    <IconButton color="primary" size="small">
                      <LinkedInIcon />
                    </IconButton>
                    <IconButton color="default" size="small">
                      <EmailIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Sección de Supervisores */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          mb: 4, 
          borderRadius: '0.5rem', 
          bgcolor: '#f9fafb' 
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <SupervisorIcon sx={{ color: '#0891b2', mr: 1, fontSize: 28 }} />
          <Typography variant="h4" component="h2" fontWeight="bold">
            Supervisores
          </Typography>
        </Box>
        
        <Grid container spacing={3}>
          {supervisores.map((supervisor, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={cardStyle}>
                <Box 
                  sx={{ 
                    height: '6rem', 
                    background: 'linear-gradient(90deg, #0891b2 0%, #0ea5e9 100%)'
                  }}
                />
                <CardContent 
                  sx={{ 
                    flexGrow: 1, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    position: 'relative',
                    pt: 8,
                    pb: 3
                  }}
                >
                  <Avatar 
                    sx={{ 
                      width: 96, 
                      height: 96, 
                      position: 'absolute',
                      top: -48,
                      border: '4px solid white',
                      bgcolor: '#d1d5db'
                    }}
                    src={supervisor.imagen}
                  >
                    {supervisor.nombre.charAt(0)}
                  </Avatar>
                  <Typography variant="h6" component="h3" align="center" fontWeight="bold">
                    {supervisor.nombre}
                  </Typography>
                  <Typography color="textSecondary" gutterBottom align="center">
                    {supervisor.cargo}
                  </Typography>
                  <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 1 }}>
                    <IconButton color="primary" size="small">
                      <LinkedInIcon />
                    </IconButton>
                    <IconButton color="default" size="small">
                      <EmailIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Sección de Desarrolladores */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 4, 
          borderRadius: '0.5rem', 
          bgcolor: '#f9fafb' 
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <CodeIcon sx={{ color: '#9333ea', mr: 1, fontSize: 28 }} />
          <Typography variant="h4" component="h2" fontWeight="bold">
            Desarrolladores
          </Typography>
        </Box>
        
        <Grid container spacing={3}>
          {desarrolladores.map((dev, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={cardStyle}>
                <Box 
                  sx={{ 
                    height: '6rem', 
                    background: 'linear-gradient(90deg, #9333ea 0%, #ec4899 100%)'
                  }}
                />
                <CardContent 
                  sx={{ 
                    flexGrow: 1, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    position: 'relative',
                    pt: 8,
                    pb: 3
                  }}
                >
                  <Avatar 
                    sx={{ 
                      width: 96, 
                      height: 96, 
                      position: 'absolute',
                      top: -48,
                      border: '4px solid white',
                      bgcolor: '#d1d5db'
                    }}
                    src={dev.imagen}
                  >
                    {dev.nombre.charAt(0)}
                  </Avatar>
                  <Typography variant="h6" component="h3" align="center" fontWeight="bold">
                    {dev.nombre}
                  </Typography>
                  <Typography color="textSecondary" gutterBottom align="center">
                    {dev.cargo}
                  </Typography>
                  <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center', gap: 1 }}>
                    <IconButton color="primary" size="small">
                      <GitHubIcon />
                    </IconButton>
                    <IconButton color="primary" size="small">
                      <LinkedInIcon />
                    </IconButton>
                    <IconButton color="default" size="small">
                      <EmailIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
};

export default Equipo; 