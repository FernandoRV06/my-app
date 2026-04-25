import { Box, Typography } from '@mui/material';

function About() {
  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" gutterBottom>
        Acerca de
      </Typography>
      <Typography variant="body1">
        Esta es una aplicación de React creada con Vite, React Router y Material UI como parte de una práctica escolar.
      </Typography>
    </Box>
  );
}

export default About;