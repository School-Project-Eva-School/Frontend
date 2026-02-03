import { createTheme } from '@mui/material/styles';

/**
 * EVA Pharma identity: dark background + golden accents
 * Ref: https://www.evapharma.com/en
 */
export const appTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#D4AF37',
      light: '#E5C76B',
      dark: '#B8960C',
      contrastText: '#0a0a0a',
    },
    secondary: {
      main: '#C9A227',
      light: '#E0C158',
      dark: '#A68B1E',
      contrastText: '#0a0a0a',
    },
    success: { main: '#22C55E' },
    warning: { main: '#F59E0B' },
    error: { main: '#EF4444' },
    info: { main: '#D4AF37' },
    background: {
      default: '#0a0a0a',
      paper: 'rgba(18, 18, 18, 0.95)',
    },
    text: {
      primary: 'rgba(255, 255, 255, 0.95)',
      secondary: 'rgba(255, 255, 255, 0.7)',
      disabled: 'rgba(255, 255, 255, 0.5)',
    },
    divider: 'rgba(212, 175, 55, 0.2)',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(18, 18, 18, 0.9)',
          backgroundImage: 'none',
          border: '1px solid rgba(212, 175, 55, 0.15)',
          boxShadow: '0 4px 24px rgba(0, 0, 0, 0.4)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(10, 10, 10, 0.9)',
          borderColor: 'rgba(212, 175, 55, 0.2)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: 'rgba(10, 10, 10, 0.98)',
          borderRight: '1px solid rgba(212, 175, 55, 0.2)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: 'rgba(212, 175, 55, 0.3)' },
            '&:hover fieldset': { borderColor: 'rgba(212, 175, 55, 0.5)' },
            '&.Mui-focused fieldset': { borderColor: '#D4AF37' },
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: 'rgba(18, 18, 18, 0.98)',
          border: '1px solid rgba(212, 175, 55, 0.2)',
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: { borderCollapse: 'collapse' },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: { borderBottom: '2px solid rgba(212, 175, 55, 0.3)' },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(212, 175, 55, 0.12)',
          color: 'rgba(255, 255, 255, 0.9)',
        },
        head: {
          fontWeight: 700,
          color: 'rgba(212, 175, 55, 0.95)',
          backgroundColor: 'rgba(0, 0, 0, 0.2)',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': { backgroundColor: 'rgba(212, 175, 55, 0.06)' },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: { backgroundColor: '#D4AF37' },
        flexContainer: { gap: 4 },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          color: 'rgba(255, 255, 255, 0.7)',
          '&.Mui-selected': { color: '#D4AF37' },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: 'rgba(18, 18, 18, 0.98)',
          border: '1px solid rgba(212, 175, 55, 0.25)',
          borderRadius: 12,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(18, 18, 18, 0.95)',
          border: '1px solid rgba(212, 175, 55, 0.15)',
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
        colorSuccess: { backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#22C55E' },
        colorWarning: { backgroundColor: 'rgba(245, 158, 11, 0.2)', color: '#F59E0B' },
        colorError: { backgroundColor: 'rgba(239, 68, 68, 0.2)', color: '#EF4444' },
        colorDefault: { backgroundColor: 'rgba(212, 175, 55, 0.2)', color: '#D4AF37' },
      },
    },
  },
});
