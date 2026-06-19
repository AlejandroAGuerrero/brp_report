import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, Button, Modal, IconButton, Grid, Chip, Card, CardContent } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ApiIcon from '@mui/icons-material/Api';
import StorageIcon from '@mui/icons-material/Storage';
import CodeIcon from '@mui/icons-material/Code';
import HubIcon from '@mui/icons-material/Hub';
import ChatIcon from '@mui/icons-material/Chat';
import ComputerIcon from '@mui/icons-material/Computer';
import SettingsIcon from '@mui/icons-material/Settings';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const MCP_anibal = () => {
  const { darkMode } = useContext(ThemeContext);

  // Estados para controlar los modales
  const [openFlujoModal, setOpenFlujoModal] = useState(false);

  // Estilos para los modales
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: 1000,
    maxHeight: '85vh',
    bgcolor: darkMode === 1 ? '#1a1a1a' : 'background.paper',
    color: darkMode === 1 ? 'white' : 'inherit',
    borderRadius: 2,
    boxShadow: 24,
    p: 0,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  };

  const modalContentStyle = {
    p: 3,
    overflowY: 'auto'
  };

  const modalHeaderStyle = {
    p: 2,
    background: 'linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%)',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
      bgcolor: darkMode === 1 ? '#121212' : 'inherit',
      minHeight: '100vh'
    }}>
      <ScrollToTop />
      <Typography 
        variant="h4" 
        component="h1" 
        gutterBottom 
        sx={{ 
          color: darkMode === 1 ? '#e0e0e0' : '#2c3e50',
          textAlign: 'center',
          mb: 4
        }}
      >
        ¿Qué es MCP (Model Context Protocol)?
      </Typography>

      {/* Sección 1: Definición de MCP */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1 
            ? 'linear-gradient(90deg, #1a2744 0%, #2c3e67 100%)' 
            : 'linear-gradient(90deg, #4070F4 0%, #6E8EF7 100%)',  
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <ApiIcon />
            <Typography variant="h6">Protocolo MCP</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ 
              color: darkMode === 1 ? '#e0e0e0' : 'inherit',
              fontSize: '1.1rem',
              lineHeight: 1.6
            }}
          >
            MCP es un <strong>protocolo abierto</strong> que estandariza la forma en la que se conectan 
            modelos de IA a diferentes servicios externos como herramientas, bases de datos y plantillas predefinidas.
          </Typography>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#0f3460' : '#f0f7ff', 
            borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #4070F4',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Características Principales
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              • <strong>Protocolo abierto</strong> - Gratuito y accesible para todos<br/>
              • <strong>Estandarización</strong> - Forma consistente de conectar IA con servicios externos<br/>
              • <strong>Flexibilidad</strong> - Compatible con múltiples tipos de servicios y aplicaciones<br/>
              • <strong>Escalabilidad</strong> - Permite múltiples conexiones simultáneas
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 2: Ventajas */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, #0f766e 0%, #0d9488 100%)'
            : 'linear-gradient(90deg, #0d9488 0%, #14b8a6 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CheckCircleIcon />
            <Typography variant="h6">Ventajas del Protocolo MCP</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card sx={{ 
                height: '100%',
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdfa',
                border: darkMode === 1 ? '1px solid #14b8a6' : '1px solid #0d9488'
              }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <HubIcon sx={{ color: '#14b8a6' }} />
                    <Typography variant="h6" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                      Integraciones Pre-built
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}>
                    Una amplia lista de integraciones predefinidas que el LLM puede conectarse 
                    de manera inmediata sin necesidad de configuración adicional.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card sx={{ 
                height: '100%',
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdfa',
                border: darkMode === 1 ? '1px solid #14b8a6' : '1px solid #0d9488'
              }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <SettingsIcon sx={{ color: '#14b8a6' }} />
                    <Typography variant="h6" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                      Integraciones Personalizadas
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}>
                    Manera estandarizada para crear integraciones personalizadas 
                    para aplicaciones de IA específicas.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card sx={{ 
                height: '100%',
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdfa',
                border: darkMode === 1 ? '1px solid #14b8a6' : '1px solid #0d9488'
              }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <CodeIcon sx={{ color: '#14b8a6' }} />
                    <Typography variant="h6" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                      Protocolo Abierto
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}>
                    Es gratis y todos pueden implementarlo, 
                    promoviendo la colaboración y el desarrollo comunitario.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card sx={{ 
                height: '100%',
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#f0fdfa',
                border: darkMode === 1 ? '1px solid #14b8a6' : '1px solid #0d9488'
              }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <ComputerIcon sx={{ color: '#14b8a6' }} />
                    <Typography variant="h6" sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}>
                      Facilidad de Cambio
                    </Typography>
                  </Stack>
                  <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}>
                    Facilidad de cambio entre diferentes aplicaciones 
                    y puede tomar tu contexto de manera transparente.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Sección 3: Partes que lo conforman */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, #7c3aed 0%, #8b5cf6 100%)'
            : 'linear-gradient(90deg, #8b5cf6 0%, #a855f7 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <HubIcon />
            <Typography variant="h6">Partes que Conforman MCP</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            El protocolo MCP está compuesto por tres elementos principales que trabajan en conjunto 
            para facilitar la comunicación entre modelos de IA y servicios externos.
          </Typography>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#faf5ff',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #8b5cf6' : '1px solid #8b5cf6',
                textAlign: 'center',
                height: '100%'
              }}>
                <ChatIcon sx={{ fontSize: 60, color: '#8b5cf6', mb: 2 }} />
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Host MCP
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  Contiene varios clientes y puede ser una aplicación de chat o un IDE (como Cursor). 
                  Es el punto de entrada principal para las interacciones con el usuario.
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#faf5ff',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #8b5cf6' : '1px solid #8b5cf6',
                textAlign: 'center',
                height: '100%'
              }}>
                <ApiIcon sx={{ fontSize: 60, color: '#8b5cf6', mb: 2 }} />
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Servidores MCP
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  Pueden estar conectados varios servidores al host. No importa si se conectan 
                  múltiples servidores simultáneamente.
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box sx={{ 
                p: 3, 
                bgcolor: darkMode === 1 ? '#2a2a2a' : '#faf5ff',
                borderRadius: 2,
                border: darkMode === 1 ? '1px solid #8b5cf6' : '1px solid #8b5cf6',
                textAlign: 'center',
                height: '100%'
              }}>
                <HubIcon sx={{ fontSize: 60, color: '#8b5cf6', mb: 2 }} />
                <Typography 
                  variant="h6" 
                  gutterBottom
                  sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                >
                  Protocolo MCP
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
                >
                  Actúa como intermediario entre los servidores y el host, facilitando 
                  la comunicación y el intercambio de herramientas y datos.
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#581c87' : '#faf5ff', 
            borderLeft: darkMode === 1 ? '4px solid #8b5cf6' : '4px solid #8b5cf6',
            p: 3,
            borderRadius: '0 8px 8px 0',
            mt: 3
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Servicios Conectables
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              Los servidores MCP pueden conectarse a:<br/>
              • <strong>Bases de datos</strong> (relacionales o NoSQL)<br/>
              • <strong>APIs</strong> (cualquier estándar de API)<br/>
              • <strong>Código de programación</strong> (especialmente útil en editores de código con IA)
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Sección 4: Ejemplo Práctico */}
      <Paper elevation={3} sx={{ 
        p: 0, 
        borderRadius: 4, 
        overflow: 'hidden',
        maxWidth: 1000,
        width: '100%',
        margin: '0 auto',
        mb: 3,
        bgcolor: darkMode === 1 ? '#1e1e1e' : 'background.paper'
      }}>
        <Box sx={{ 
          p: 3, 
          background: darkMode === 1
            ? 'linear-gradient(90deg, #dc2626 0%, #ef4444 100%)'
            : 'linear-gradient(90deg, #dc2626 0%, #ef4444 100%)', 
          color: 'white' 
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <CodeIcon />
            <Typography variant="h6">Ejemplo Práctico del Flujo</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography 
            paragraph 
            sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
          >
            Veamos cómo funciona MCP en un escenario real con una aplicación de chat como ejemplo.
          </Typography>

          {/* Representación visual del flujo */}
          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#2a2a2a' : '#fef2f2',
            borderRadius: 2,
            p: 3,
            mb: 3
          }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={2}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#3b82f6', 
                  borderRadius: 2, 
                  textAlign: 'center',
                  color: 'white'
                }}>
                  <ChatIcon sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="subtitle2">1. Usuario hace pregunta</Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={1} sx={{ textAlign: 'center' }}>
                <ArrowForwardIcon sx={{ fontSize: 30, color: '#ef4444' }} />
              </Grid>
              
              <Grid item xs={12} md={2}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#8b5cf6', 
                  borderRadius: 2, 
                  textAlign: 'center',
                  color: 'white'
                }}>
                  <HubIcon sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="subtitle2">2. Host consulta herramientas</Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={1} sx={{ textAlign: 'center' }}>
                <ArrowForwardIcon sx={{ fontSize: 30, color: '#ef4444' }} />
              </Grid>
              
              <Grid item xs={12} md={2}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#10b981', 
                  borderRadius: 2, 
                  textAlign: 'center',
                  color: 'white'
                }}>
                  <ApiIcon sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="subtitle2">3. Servidor responde con herramientas</Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={1} sx={{ textAlign: 'center' }}>
                <ArrowForwardIcon sx={{ fontSize: 30, color: '#ef4444' }} />
              </Grid>
              
              <Grid item xs={12} md={2}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#f59e0b', 
                  borderRadius: 2, 
                  textAlign: 'center',
                  color: 'white'
                }}>
                  <CodeIcon sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="subtitle2">4. LLM recibe y decide</Typography>
                </Box>
              </Grid>
            </Grid>

            <Box sx={{ textAlign: 'center', mt: 2 }}>
              <ArrowDownwardIcon sx={{ fontSize: 30, color: '#ef4444' }} />
            </Box>

            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={3}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#8b5cf6', 
                  borderRadius: 2, 
                  textAlign: 'center',
                  color: 'white'
                }}>
                  <HubIcon sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="subtitle2">5. Host indica herramientas al servidor</Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={1} sx={{ textAlign: 'center' }}>
                <ArrowForwardIcon sx={{ fontSize: 30, color: '#ef4444' }} />
              </Grid>
              
              <Grid item xs={12} md={3}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#10b981', 
                  borderRadius: 2, 
                  textAlign: 'center',
                  color: 'white'
                }}>
                  <StorageIcon sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="subtitle2">6. Servidor ejecuta en DB/API/Código</Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} md={1} sx={{ textAlign: 'center' }}>
                <ArrowForwardIcon sx={{ fontSize: 30, color: '#ef4444' }} />
              </Grid>
              
              <Grid item xs={12} md={3}>
                <Box sx={{ 
                  p: 2, 
                  bgcolor: '#3b82f6', 
                  borderRadius: 2, 
                  textAlign: 'center',
                  color: 'white'
                }}>
                  <ChatIcon sx={{ fontSize: 40, mb: 1 }} />
                  <Typography variant="subtitle2">7. Respuesta final al usuario</Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ 
            bgcolor: darkMode === 1 ? '#7f1d1d' : '#fef2f2', 
            borderLeft: darkMode === 1 ? '4px solid #ef4444' : '4px solid #dc2626',
            p: 3,
            borderRadius: '0 8px 8px 0'
          }}>
            <Typography 
              variant="subtitle1" 
              fontWeight="bold" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Proceso Detallado
            </Typography>
            <Typography
              sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
            >
              1. <strong>Usuario pregunta</strong> en la aplicación de chat (Host MCP)<br/>
              2. <strong>Host consulta</strong> las herramientas disponibles al Servidor MCP<br/>
              3. <strong>Servidor responde</strong> con las herramientas disponibles (DB, API o código)<br/>
              4. <strong>Host envía</strong> la pregunta + herramientas al LLM<br/>
              5. <strong>LLM indica</strong> al Host qué herramientas utilizar<br/>
              6. <strong>Host indica</strong> al servidor qué herramientas usar<br/>
              7. <strong>Servidor ejecuta</strong> los procesos en DB, API o código<br/>
              8. <strong>Servidor responde</strong> al Host, que envía al LLM para obtener la respuesta final
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<CodeIcon />}
              onClick={() => setOpenFlujoModal(true)}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none',
                px: 4,
                py: 1.5,
                bgcolor: darkMode === 1 ? '#dc2626' : '#dc2626',
                '&:hover': { 
                  bgcolor: darkMode === 1 ? '#b91c1c' : '#b91c1c' 
                }
              }}
            >
              Ver flujo detallado
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Modal de Flujo Detallado */}
      <Modal
        open={openFlujoModal}
        onClose={() => setOpenFlujoModal(false)}
        aria-labelledby="modal-flujo"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-flujo">
              Flujo Detallado del Protocolo MCP
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenFlujoModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          
          <Box sx={modalContentStyle}>
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
            >
              Proceso Completo de Comunicación MCP
            </Typography>
            
            <Grid container spacing={3} sx={{ mt: 2 }}>
              {[
                {
                  step: "1",
                  title: "Inicio de la Interacción",
                  description: "El usuario hace una pregunta en la aplicación de chat (Host MCP)",
                  icon: <ChatIcon sx={{ fontSize: 40, color: '#3b82f6' }} />,
                  color: '#3b82f6'
                },
                {
                  step: "2",
                  title: "Consulta de Herramientas",
                  description: "El Host consulta al Servidor MCP qué herramientas están disponibles",
                  icon: <HubIcon sx={{ fontSize: 40, color: '#8b5cf6' }} />,
                  color: '#8b5cf6'
                },
                {
                  step: "3",
                  title: "Respuesta del Servidor",
                  description: "El Servidor MCP responde con las herramientas disponibles (DB, API o código)",
                  icon: <ApiIcon sx={{ fontSize: 40, color: '#10b981' }} />,
                  color: '#10b981'
                },
                {
                  step: "4",
                  title: "Procesamiento por LLM",
                  description: "El LLM recibe la pregunta y las herramientas, decide cuáles usar",
                  icon: <CodeIcon sx={{ fontSize: 40, color: '#f59e0b' }} />,
                  color: '#f59e0b'
                },
                {
                  step: "5",
                  title: "Indicación al Servidor",
                  description: "El Host indica al servidor qué herramientas específicas utilizar",
                  icon: <HubIcon sx={{ fontSize: 40, color: '#8b5cf6' }} />,
                  color: '#8b5cf6'
                },
                {
                  step: "6",
                  title: "Ejecución en Servidor",
                  description: "El Servidor MCP ejecuta los procesos en DB, API o código",
                  icon: <StorageIcon sx={{ fontSize: 40, color: '#10b981' }} />,
                  color: '#10b981'
                },
                {
                  step: "7",
                  title: "Respuesta Final",
                  description: "El servidor responde al Host, que envía al LLM para obtener la respuesta final",
                  icon: <ChatIcon sx={{ fontSize: 40, color: '#3b82f6' }} />,
                  color: '#3b82f6'
                }
              ].map((item, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <Card sx={{ 
                    height: '100%',
                    bgcolor: darkMode === 1 ? '#2a2a2a' : '#f8fafc',
                    border: `2px solid ${item.color}`,
                    position: 'relative'
                  }}>
                    <CardContent sx={{ textAlign: 'center', p: 3 }}>
                      <Box sx={{ 
                        position: 'absolute', 
                        top: -15, 
                        left: '50%', 
                        transform: 'translateX(-50%)',
                        bgcolor: item.color,
                        color: 'white',
                        borderRadius: '50%',
                        width: 30,
                        height: 30,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold'
                      }}>
                        {item.step}
                      </Box>
                      
                      <Box sx={{ mt: 2, mb: 2 }}>
                        {item.icon}
                      </Box>
                      
                      <Typography 
                        variant="h6" 
                        gutterBottom
                        sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
                      >
                        {item.title}
                      </Typography>
                      
                      <Typography variant="body2" sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}>
                        {item.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            
            <Box sx={{ 
              bgcolor: darkMode === 1 ? '#0f3460' : '#f0f7ff', 
              borderLeft: darkMode === 1 ? '4px solid #60a5fa' : '4px solid #4070F4',
              p: 3,
              borderRadius: '0 8px 8px 0',
              mt: 3
            }}>
              <Typography 
                variant="subtitle1" 
                fontWeight="bold" 
                gutterBottom
                sx={{ color: darkMode === 1 ? '#e0e0e0' : 'inherit' }}
              >
                Beneficios de este Flujo
              </Typography>
              <Typography
                sx={{ color: darkMode === 1 ? '#b0b0b0' : 'inherit' }}
              >
                • <strong>Modularidad</strong> - Cada componente tiene una función específica<br/>
                • <strong>Escalabilidad</strong> - Se pueden agregar múltiples servidores<br/>
                • <strong>Flexibilidad</strong> - Compatible con diferentes tipos de servicios<br/>
                • <strong>Eficiencia</strong> - El LLM solo recibe las herramientas necesarias<br/>
                • <strong>Transparencia</strong> - El usuario obtiene respuestas basadas en datos reales
              </Typography>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default MCP_anibal;
