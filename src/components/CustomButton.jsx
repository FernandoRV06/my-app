import { Button } from '@mui/material';

function CustomButton({ onClick, children, color = 'primary' }) {
  return (
    <Button
      variant="contained"
      color={color}
      onClick={onClick}
      sx={{ borderRadius: '20px', padding: '10px 24px', margin: '8px' }}
    >
      {children}
    </Button>
  );
}

export default CustomButton;