import React from 'react';
import { 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow 
} from '@mui/material';

const Reportes = () => {
  const reportes = [
    {
      id: 1,
      nombre: "Reporte Mensual",
      fecha: "2024-03-01",
      estado: "Completado",
      responsable: "Ana García"
    },
    {
      id: 2,
      nombre: "Reporte Trimestral",
      fecha: "2024-03-15",
      estado: "En proceso",
      responsable: "Carlos Rodríguez"
    },
    {
      id: 3,
      nombre: "Reporte Anual",
      fecha: "2024-03-30",
      estado: "Pendiente",
      responsable: "Laura Martínez"
    }
  ];

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Reportes
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre del Reporte</TableCell>
              <TableCell>Fecha</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Responsable</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reportes.map((reporte) => (
              <TableRow key={reporte.id}>
                <TableCell>{reporte.id}</TableCell>
                <TableCell>{reporte.nombre}</TableCell>
                <TableCell>{reporte.fecha}</TableCell>
                <TableCell>{reporte.estado}</TableCell>
                <TableCell>{reporte.responsable}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Reportes; 