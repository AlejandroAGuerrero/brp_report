import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        background: 'linear-gradient(90deg, #0d47a1 0%, #2196f3 100%)',
        color: 'white',
        padding: '20px',
        position: 'relative',
        marginTop: 'auto',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
          opacity: 0.1,
          animation: 'moveBackground 20s linear infinite',
        },
        '@keyframes moveBackground': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '100% 100%' }
        }
      }}
    >
      <Typography variant="body2" align="center">
        © 2024 BARPE AI. Todos los derechos reservados.
      </Typography>
    </Box>
  );
};

export default Footer; 