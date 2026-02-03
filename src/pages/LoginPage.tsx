import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
} from '@mui/material';
import { LocalHospital as LogoIcon, Email as EmailIcon, Lock as LockIcon } from '@mui/icons-material';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';
import { MOCK_USERS } from '@/data';
import { USER_ROLE_LABELS } from '@/types';
import type { UserRole } from '@/types';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Login successful');
      navigate('/dashboard');
    } catch {
      setError('Invalid email or password');
      toast.error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  const demoAccounts = Object.entries(MOCK_USERS).slice(0, 5).map(([emailKey, cred]) => ({
    email: emailKey,
    password: cred.password,
    role: USER_ROLE_LABELS[cred.user.role as UserRole],
  }));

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
      <Box
        sx={{
          width: '100%',
          maxWidth: 960,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 4,
          alignItems: 'center',
        }}
      >
        <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: { xs: 'center', md: 'flex-start' }, mb: 3 }}>
            <Box
              sx={{
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                p: 1.5,
                borderRadius: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LogoIcon sx={{ fontSize: 40 }} />
            </Box>
            <Box>
              <Typography variant="h4" fontWeight="bold" color="primary.main">
                EVA Pharma
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Internal Operations Management
              </Typography>
            </Box>
          </Box>
          <Typography variant="h5" fontWeight="600" gutterBottom>
            Welcome Back
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Streamline your school's internal operations with our comprehensive management system.
          </Typography>
          <Box
            sx={{
              bgcolor: 'rgba(10,10,10,0.8)',
              backdropFilter: 'blur(8px)',
              p: 2,
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'primary.main',
            }}
          >
            <Typography variant="subtitle2" fontWeight="600" color="primary.light" sx={{ mb: 1.5 }}>
              Demo Accounts
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {demoAccounts.map((account, index) => (
                <Box
                  key={index}
                  sx={{
                    bgcolor: 'background.paper',
                    p: 1.5,
                    borderRadius: 1,
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="body2" fontWeight="medium">
                    {account.role}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {account.email} / {account.password}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Card elevation={8} sx={{ maxWidth: 440, mx: 'auto', bgcolor: 'background.paper', border: '1px solid', borderColor: 'primary.dark' }}>
          <CardHeader
            title="Sign In"
            subheader="Enter your credentials to access your account"
          />
          <CardContent>
            <form onSubmit={handleSubmit}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {error && (
                  <Alert severity="error" onClose={() => setError('')}>
                    {error}
                  </Alert>
                )}
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  placeholder="your.email@school.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={loading}
                  sx={{ mt: 1 }}
                >
                  {loading ? 'Signing in...' : 'Sign In'}
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
