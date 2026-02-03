import { Box, Container, Typography, Link } from '@mui/material';
import { LocalHospital as LogoIcon } from '@mui/icons-material';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        py: 3,
        px: 2,
        borderTop: '1px solid',
        borderColor: 'primary.main',
        bgcolor: 'rgba(10, 10, 10, 0.95)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LogoIcon sx={{ color: 'primary.main', fontSize: 28 }} />
            <Typography variant="subtitle1" fontWeight="700" color="primary.main">
              EVA Pharma
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Typography variant="body2" color="text.secondary">
              © {currentYear} EVA Pharma. All rights reserved.
            </Typography>
            <Link
              href="https://www.evapharma.com/en"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: 'primary.light',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': { color: 'primary.main', textDecoration: 'underline' },
              }}
            >
              evapharma.com
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
