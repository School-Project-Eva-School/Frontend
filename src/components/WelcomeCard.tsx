import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Typography,
  Box,
  alpha,
} from '@mui/material';
import { Info as InfoIcon, Close as CloseIcon } from '@mui/icons-material';

export function WelcomeCard() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <Card
      sx={{
        border: '1px solid',
        borderColor: 'primary.light',
        bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
      }}
    >
      <CardHeader
        sx={{ pb: 1 }}
        avatar={
          <Box
            sx={{
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              p: 0.75,
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <InfoIcon />
          </Box>
        }
        action={
          <IconButton size="small" onClick={() => setIsVisible(false)} aria-label="Close">
            <CloseIcon />
          </IconButton>
        }
        title={
          <Typography variant="h6" fontWeight="600" color="primary.main">
            Welcome to EVA Pharma
          </Typography>
        }
      />
      <CardContent sx={{ pt: 0 }}>
        <Typography variant="body2" color="text.secondary" paragraph>
          Internal Operations Management System - Your all-in-one solution for managing operations.
        </Typography>
        <Typography variant="body2" fontWeight="600" color="primary.light" gutterBottom>
          Quick Tips:
        </Typography>
        <Box component="ul" sx={{ m: 0, pl: 2.5, color: 'text.secondary' }}>
          <Typography component="li" variant="body2" sx={{ mb: 0.5 }}>
            Navigate between modules using the sidebar
          </Typography>
          <Typography component="li" variant="body2" sx={{ mb: 0.5 }}>
            Use search and filters to find specific records
          </Typography>
          <Typography component="li" variant="body2" sx={{ mb: 0.5 }}>
            Export reports with the download buttons
          </Typography>
          <Typography component="li" variant="body2">
            Check your profile menu (top right) for settings
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
