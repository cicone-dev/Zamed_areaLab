import { useParams } from "react-router-dom";
import { useEffect, useState } from 'react'
import { 
  Typography, 
  List, 
  ListItem, 
  ListItemText, 
  Box, 
  Alert, 
  TableBody,
  TableCell,
  Table,
  TableHead,
  TableRow,
  Paper,
  TableContainer, 
  CircularProgress,
  Button,
} from '@mui/material'




export default function EnvioExames() {
  const examesPendentes = [
    { id: 1, PACIENTE: "Ana" },
    { id: 2, PACIENTE: "Marilene" },
    { id: 3, PACIENTE: "Jorge" },
    { id: 4, PACIENTE: "Guilherme" },
    { id: 5, PACIENTE: "Divo" },
  ];

  const handleEnviar = (p) => {
    
    alert(`Resultado do Exame Enviado com Sucesso Para ${p.PACIENTE} (ID: ${p.id})`);

   
  };

  return (
    <Box sx={{ p: 3 }}>
      <h3>Envio Dos Exames</h3>

      <TableContainer component={Paper} sx={{ maxWidth: 400, borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", backgroundColor: "#57C59B", color: "white" }}>
                ID
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", backgroundColor: "#57C59B", color: "white" }}>
                PACIENTE
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", backgroundColor: "#57C59B", color: "white", textAlign: "center" }}>
                EXAMES
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {examesPendentes.map((p) => (
              <TableRow key={p.id}>
                <TableCell>{p.id}</TableCell>
                <TableCell>{p.PACIENTE}</TableCell>
                <TableCell align="center">
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleEnviar(p)}
                    size="small"
                  >
                    Enviar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
