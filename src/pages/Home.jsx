import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../components/CustomButton';

function Home() {
  const [contador, setContador] = useState(0);

  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" gutterBottom>
        Bienvenido a la página de Inicio
      </Typography>

      <Typography variant="body1" sx={{ marginBottom: 2 }}>
        El valor actual del contador es: <strong>{contador}</strong>
      </Typography>

      <CustomButton onClick={() => setContador(contador + 1)}>
        Aumentar contador
      </CustomButton>
    </Box>
  );
}

export default Home;