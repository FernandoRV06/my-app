import { Box, Typography } from '@mui/material';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1976d2',
        color: 'white',
        textAlign: 'center',
        padding: '16px',
        marginTop: 'auto',
      }}
    >
      <Typography variant="body2">
        © 2024 Mi Aplicación
      </Typography>
    </Box>
  );
}

export default Footer;