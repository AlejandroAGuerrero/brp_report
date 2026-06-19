import React, { useState, useContext } from 'react';
import { Box, Typography, Paper, Stack, List, ListItem, Button, Modal, IconButton, Link } from '@mui/material';
import PsychologyIcon from '@mui/icons-material/Psychology';
import ImageIcon from '@mui/icons-material/Image';
import LaunchIcon from '@mui/icons-material/Launch';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import CloseIcon from '@mui/icons-material/Close';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { ThemeContext } from '../../context/ThemeContext';
import ScrollToTop from '../ScrollToTop';

const Reporte27MAR25 = () => {
  const { darkMode } = useContext(ThemeContext);
  const [openPromptModal, setOpenPromptModal] = useState(false);

  // Estilos para el modal
  const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '80%',
    maxWidth: 700,
    maxHeight: '80vh',
    bgcolor: 'background.paper',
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

  const promptContent = `Necesito que analices la página que se te adjunte y determines el tipo de estructura que contiene, como "texto simple", "texto complejo", "texto con imagen simple", "texto con imagen complejo", "imagen central compleja" etc.

Tu respuesta debe ser unicamente:
***estructura reconocida***

No añadas comentarios adicionales ni análisis.`;

  return (
    <Box sx={{ 
      p: 3, 
      display: 'flex', 
      flexDirection: 'column',
    }}>
      <ScrollToTop />
      <Typography variant="h4" component="h1" gutterBottom sx={{ color: '#2c3e50' }}>
        Reporte Ejecutivo - 27/MAR/25
      </Typography>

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
          color: 'white' 
          }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <PsychologyIcon />
            <Typography variant="h6">Entrenamiento de clasificación de estructuras</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3 }}>
          <Typography paragraph>
            Se seleccionaron una variedad de páginas con diferentes estructuras que se tenían almacenadas anteriormente, 
            estas se pueden observar <Link 
              href="https://drive.google.com/drive/folders/1FNogjjCfqcOD-Uz92TLK-hjVLJz7p_uH?usp=drive_link" 
              target="_blank" 
              rel="noopener noreferrer"
              color="primary"
            >
              aquí
            </Link>.
          </Typography>

          <Typography paragraph>
            Teniendo ya el material de imágenes, se prosiguió a generar el "dataset" de entrenamiento, este se conforma 
            por inputs (imágenes de páginas) y outputs (salidas).
          </Typography>

          <Box sx={{ 
            bgcolor: '#fff3e0', 
            borderLeft: '4px solid #ed6c02',
            p: 2,
            borderRadius: '0 8px 8px 0',
            my: 2
          }}>
            <Typography variant="subtitle2" color="warning.main">
              NOTA: Al inicio se intentó generar un dataset con un archivo .csv pero al momento de importar no se 
              acomodaban los datos en las columnas correspondientes aparte de que las imágenes únicamente se pueden 
              adjuntar por medio de la interfaz de Google AI Studio
            </Typography>
          </Box>

          {/* Sección del Prompt */}
          <Box sx={{ mt: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} mb={2}>
              <FormatQuoteIcon color="primary" />
              <Typography variant="h6">Prompt Utilizado</Typography>
            </Stack>

            <Button
              variant="outlined"
              color="primary"
              startIcon={<VisibilityIcon />}
              onClick={() => setOpenPromptModal(true)}
              sx={{ 
                mt: 1,
                borderRadius: 2,
                textTransform: 'none'
              }}
            >
              Ver prompt
            </Button>
          </Box>

          {/* Sección de Ejemplos */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Ejemplos de páginas con clasificación
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Texto con imagen simple
              </Typography>
              <Stack direction="row" spacing={2}>
                <Button 
                  variant="contained"
                  startIcon={<ImageIcon />}
                  href="https://drive.google.com/uc?export=view&id=1mMDvsPhUQxPV9BTldjACJAH_UhpcHOCW"
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ 
                    mb: 2,
                    bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                    '&:hover': { 
                    bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                    }
                  }}
                >
                  Ejemplo 1
                </Button>
                <Button 
                  variant="contained"
                  startIcon={<ImageIcon />}
                  href="https://drive.google.com/uc?export=view&id=1wGRNnW7-rC7PG4RmGY-61yCOqjT1apSv"
                  target="_blank"
                  rel="noopener noreferrer"
                                    sx={{ 
                    mb: 2,
                    bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                    '&:hover': { 
                    bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                    }
                  }}
                >
                  Ejemplo 2
                </Button>
              </Stack>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Texto con imagen complejo
              </Typography>
              <Button 
                variant="contained"
                startIcon={<ImageIcon />}
                href="https://drive.google.com/uc?export=view&id=1cBYZT2xirMleMPuS_8tA69w6pLpP2col"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ 
                  mb: 2,
                  bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                  '&:hover': { 
                  bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                  }
                }}
              >
                Ver ejemplo
              </Button>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Solo imagen
              </Typography>
              <Button 
                variant="contained"
                startIcon={<ImageIcon />}
                href="https://drive.google.com/uc?export=view&id=1LQE5sb7SKqwWFvhDtsUBvx-SHz0lHrDA"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ 
                  mb: 2,
                  bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                  '&:hover': { 
                  bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                  }
                }}
              >
                Ver ejemplo
              </Button>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Imagen central compleja
              </Typography>
              <Button 
                variant="contained"
                startIcon={<ImageIcon />}
                href="https://drive.google.com/uc?export=view&id=11xSZ-ON7O2RR_5kHSNDQgWti2nK5dXeV"
                target="_blank"
                rel="noopener noreferrer"
                  sx={{ 
                  mb: 2,
                  bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                  '&:hover': { 
                  bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                  }
                }}
              >
                Ver ejemplo
              </Button>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Texto complejo
              </Typography>
              <Button 
                variant="contained"
                startIcon={<ImageIcon />}
                href="https://drive.google.com/uc?export=view&id=1tKmKzF5-YX7lL2R6kQwOiB6RwwRL3pqh"
                target="_blank"
                rel="noopener noreferrer"
                  sx={{ 
                  mb: 2,
                  bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                  '&:hover': { 
                  bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                  }
                }}
              >
                Ver ejemplo
              </Button>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                Texto simple
              </Typography>
              <Button 
                variant="contained"
                startIcon={<ImageIcon />}
                href="https://drive.google.com/uc?export=view&id=1JDjIpFaIeFPdSTpy-cz_LtDdsmBnhTrq"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ 
                  mb: 2,
                  bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                  '&:hover': { 
                  bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                  }
                }}
              >
                Ver ejemplo
              </Button>
            </Box>

          </Box>

          {/* Sección de Resultados */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Resultados
            </Typography>

            <Typography paragraph>
              El entrenamiento no ha dado resultados satisfactorios ya que al momento de adjuntar una imagen con 
              estructura compleja como la siguiente:
            </Typography>

            <Button 
              variant="contained"
              startIcon={<ImageIcon />}
              href="https://drive.google.com/uc?export=view&id=1kodZJbE8bAVX3i84rkEYkoZgcbk-OhGH"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ 
                mb: 2,
                bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                '&:hover': { 
                bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                } 
              }}
            >
              Ver imagen
            </Button>

            <Typography paragraph>
              La prueba muestra "texto con imagen simple"
            </Typography>

            <Typography paragraph sx={{ mt: 3 }}>
              Sin embargo con la siguiente si responde con "texto con imagen complejo":
            </Typography>

            <Button 
              variant="contained"
              startIcon={<ImageIcon />}
              href="https://drive.google.com/uc?export=view&id=1wi11FxtMleU_HMvoqA54_cH2Y2IBo-On"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ 
                mb: 2,
                bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                '&:hover': { 
                bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                } 
              }}
            >
              Ver imagen
            </Button>

            <Typography paragraph sx={{ mt: 3 }}>
              De igual manera con la siguiente indica que es de estructura simple:
            </Typography>

            <Button 
              variant="contained"
              startIcon={<ImageIcon />}
              href="https://drive.google.com/uc?export=view&id=1c624sZ4NmZBSfnX7Q3PjtUIWiZhDIOjF"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ 
                mb: 2,
                bgcolor: darkMode === 1 ? '#1E3A8A' : '#1976d2',
                '&:hover': { 
                bgcolor: darkMode === 1 ? '#1E40AF' : '#1565c0' 
                } 
              }}
            >
              Ver imagen
            </Button>

            {/* Continuar con los demás resultados */}
            {/* ... */}
          </Box>

          {/* Sección de Posibles Razones */}
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Posibles razones de fallo
            </Typography>

            <List>
              <ListItem>
                • El compendio de imágenes tiene cantidades variadas de las diferentes estructuras y eso puede 
                afectar el reconocimiento de estructuras
              </ListItem>
              <ListItem>
                • Proporcionar mayor contexto al prompt como las características de las diferentes estructuras
              </ListItem>
              <ListItem>
                • Organización de clasificaciones de estructuras tal vez sea recomendable simplificar o reclasificar
              </ListItem>
            </List>
          </Box>
        </Box>
      </Paper>

      {/* Modal para el prompt */}
      <Modal
        open={openPromptModal}
        onClose={() => setOpenPromptModal(false)}
        aria-labelledby="modal-prompt"
      >
        <Box sx={modalStyle}>
          <Box sx={modalHeaderStyle}>
            <Typography variant="h6" id="modal-prompt">
              Prompt de Clasificación
            </Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setOpenPromptModal(false)}
              aria-label="cerrar"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={modalContentStyle}>
            <Typography sx={{ whiteSpace: 'pre-line' }}>
              {promptContent}
            </Typography>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default Reporte27MAR25;
