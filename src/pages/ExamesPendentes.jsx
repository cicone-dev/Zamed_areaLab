import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
  CircularProgress 
} from '@mui/material'



import PrescriptionForm from '../pages/PrescriptionVerification'
import { useAuth } from '../contexts/AuthContext'
import envioR from './EnvioR'

export default function Dashboard() {
  const [prescriptions, setPrescriptions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const response = await fetch('/api/prescriptions')
        if (!response.ok) throw new Error('Erro ao carregar prescrições')
        const data = await response.json()
        
        // Verificação de estrutura dos dados
        if (!Array.isArray(data)) {
          throw new Error('Formato inválido de dados recebidos')
        }
        
        setPrescriptions(data)
      } catch (err) {
        console.error('Erro no fetch:', err)
        setError(err.message)
        setPrescriptions([])
      } finally {
        setLoading(false)
      }
    }

    fetchPrescriptions()
  }, [])

  const handleNewPrescription = (newPrescription) => {
    setPrescriptions(prev => [newPrescription, ...prev])
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    )
  }


  
  
const examesPendentes = [
    { id: 1, MEDICO: "Silva" },
    { id: 2, MEDICO: "Marlene" },
    { id: 3, MEDICO: "Joice" },
    { id: 4, MEDICO: "Sampaio" },
    { id: 5, MEDICO: "Rubens" },
  ];



  return (
      <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Bem-vindo ao {user?.name || ''}
      </Typography>
      
      
      <h3>Exames pendentes</h3>
       <TableContainer component={Paper} sx={{ maxWidth: 400, borderRadius: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", backgroundColor: "#57C59B", color: "white" }}>ID</TableCell>
              <TableCell sx={{ fontWeight: "bold", backgroundColor: "#57C59B", color: "white" }}>MEDICO</TableCell>
              <TableCell sx={{ fontWeight: "bold", backgroundColor: "#57C59B", color: "white" }}>EXAMES</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {examesPendentes.map((examesPendentes) => (
              <TableRow key={examesPendentes.id}>
                <TableCell>{examesPendentes.id}</TableCell>
                <TableCell>{examesPendentes.MEDICO}</TableCell>
                <TableCell>
                  {examesPendentes.exames}
                  <button onClick={() => navigate("/EnvioR")}>
      Pacientes
    </button>
        
          </TableCell>
              </TableRow>
              
            ))}
            

             
          </TableBody>
        </Table>
      </TableContainer>


    
      </Box>
     
  

  )
}
