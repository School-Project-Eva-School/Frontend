import { useNavigate } from 'react-router-dom';
import { Box, Card, CardContent, Button, Typography } from '@mui/material';
import { Security as ShieldIcon } from '@mui/icons-material';

export function UnauthorizedPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        /* background from global body (EVA Pharma) */
      }}
    >
      <Card sx={{ maxWidth: 440, width: '100%', border: '1px solid', borderColor: 'primary.dark' }}>
        <CardContent sx={{ textAlign: 'center', pt: 3 }}>
          <Box
            sx={{
              mx: 'auto',
              width: 80,
              height: 80,
              bgcolor: 'error.light',
              color: 'error.main',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <ShieldIcon sx={{ fontSize: 48 }} />
          </Box>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Access Denied
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            You don't have permission to access this resource. Please contact your administrator if
            you believe this is an error.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', pt: 1 }}>
            <Button variant="outlined" onClick={() => navigate(-1)}>
              Go Back
            </Button>
            <Button variant="contained" onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
