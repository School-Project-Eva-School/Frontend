import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Button,
  Drawer,
  List,
  ListItemButton,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Schedule as AttendanceIcon,
  People as HrIcon,
  Payments as PayrollIcon,
  Restaurant as CanteenIcon,
  Inventory as InventoryIcon,
  ShoppingCart as ProcurementIcon,
  Build as WorkshopIcon,
  BusinessCenter as AssetsIcon,
  BarChart as ReportsIcon,
  LocalHospital as LogoIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useAuthStore } from '@/store/authStore';
import { hasModuleAccess } from '@/lib/permissions';
import { Footer } from '@/components/Footer';

const MODULE_ICONS: Record<string, React.ComponentType<{ sx?: object }>> = {
  dashboard: DashboardIcon,
  attendance: AttendanceIcon,
  hr: HrIcon,
  payroll: PayrollIcon,
  canteen: CanteenIcon,
  inventory: InventoryIcon,
  procurement: ProcurementIcon,
  workshop: WorkshopIcon,
  assets: AssetsIcon,
  reports: ReportsIcon,
};

const MODULE_LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  attendance: 'Attendance',
  hr: 'Human Resources',
  payroll: 'Payroll',
  canteen: 'Canteen',
  inventory: 'Inventory',
  procurement: 'Procurement',
  workshop: 'Workshop',
  assets: 'Assets',
  reports: 'Reports',
};

const DRAWER_WIDTH = 280;

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));

  const handleLogout = () => {
    setAnchorEl(null);
    logout();
    navigate('/login');
  };

  const navItems = [
    { id: 'dashboard', path: '/dashboard' },
    ...(user?.role
      ? [
          hasModuleAccess(user.role, 'attendance') && { id: 'attendance', path: '/attendance' },
          hasModuleAccess(user.role, 'hr') && { id: 'hr', path: '/hr' },
          hasModuleAccess(user.role, 'payroll') && { id: 'payroll', path: '/payroll' },
          hasModuleAccess(user.role, 'canteen') && { id: 'canteen', path: '/canteen' },
          hasModuleAccess(user.role, 'inventory') && { id: 'inventory', path: '/inventory' },
          hasModuleAccess(user.role, 'procurement') && { id: 'procurement', path: '/procurement' },
          hasModuleAccess(user.role, 'workshop') && { id: 'workshop', path: '/workshop' },
          hasModuleAccess(user.role, 'assets') && { id: 'assets', path: '/assets' },
          hasModuleAccess(user.role, 'reports') && { id: 'reports', path: '/reports' },
        ].filter(Boolean)
      : []),
  ] as { id: string; path: string }[];

  const NavLink = ({ item }: { item: { id: string; path: string } }) => {
    const isActive =
      location.pathname === item.path || location.pathname.startsWith(item.path + '/');
    const Icon = MODULE_ICONS[item.id] ?? DashboardIcon;
    const label = MODULE_LABELS[item.id] ?? item.id;
    return (
      <Button
        key={item.id}
        onClick={() => {
          navigate(item.path);
          setMobileMenuOpen(false);
        }}
        startIcon={<Icon sx={{ fontSize: 20 }} />}
        sx={{
          color: isActive ? 'primary.main' : 'text.secondary',
          borderBottom: isActive ? 2 : 0,
          borderColor: 'primary.main',
          borderRadius: 0,
          px: 2,
          py: 1.5,
          minHeight: 64,
          fontWeight: isActive ? 700 : 500,
          '&:hover': {
            bgcolor: 'rgba(212, 175, 55, 0.08)',
            color: 'primary.light',
          },
        }}
      >
        {label}
      </Button>
    );
  };

  const MobileDrawer = () => (
    <Drawer
      anchor="right"
      open={mobileMenuOpen}
      onClose={() => setMobileMenuOpen(false)}
      ModalProps={{ keepMounted: true }}
      sx={{
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          bgcolor: 'rgba(10, 10, 10, 0.98)',
          borderLeft: '1px solid',
          borderColor: 'primary.main',
        },
      }}
    >
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight="700" color="primary.main">
          Menu
        </Typography>
        <IconButton onClick={() => setMobileMenuOpen(false)} color="inherit" size="small">
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ py: 2 }}>
        {navItems.map((item) => {
          const Icon = MODULE_ICONS[item.id] ?? DashboardIcon;
          const isActive =
            location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <ListItemButton
              key={item.id}
              selected={isActive}
              onClick={() => {
                navigate(item.path);
                setMobileMenuOpen(false);
              }}
              sx={{
                py: 1.5,
                '&.Mui-selected': {
                  bgcolor: 'rgba(212, 175, 55, 0.15)',
                  borderLeft: 3,
                  borderColor: 'primary.main',
                  '&:hover': { bgcolor: 'rgba(212, 175, 55, 0.2)' },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: isActive ? 'primary.main' : 'inherit' }}>
                <Icon />
              </ListItemIcon>
              <ListItemText primary={MODULE_LABELS[item.id] ?? item.id} primaryTypographyProps={{ fontWeight: isActive ? 600 : 400 }} />
            </ListItemButton>
          );
        })}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
            {user?.name?.substring(0, 2).toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight="600">{user?.name}</Typography>
            <Typography variant="caption" color="text.secondary">{user?.department}</Typography>
          </Box>
        </Box>
      </Box>
    </Drawer>
  );

  const currentPageLabel = MODULE_LABELS[location.pathname.split('/')[1]] ?? 'Dashboard';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'transparent' }}>
      {/* Top Navbar - EVA Pharma style */}
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'rgba(10, 10, 10, 0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid',
          borderColor: 'primary.main',
        }}
      >
        <Toolbar disableGutters sx={{ px: { xs: 1, sm: 2 }, minHeight: { xs: 56, md: 64 } }}>
          {/* Logo */}
          <Box
            onClick={() => navigate('/dashboard')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              mr: { xs: 1, md: 3 },
              cursor: 'pointer',
            }}
          >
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
              <LogoIcon sx={{ fontSize: 28 }} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight="bold" color="primary.main" sx={{ lineHeight: 1.2 }}>
                EVA Pharma
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                Internal Operations
              </Typography>
            </Box>
          </Box>

          {/* Desktop nav links */}
          <Box sx={{ flex: 1, display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 0 }}>
            {navItems.map((item) => (
              <NavLink key={item.id} item={item} />
            ))}
          </Box>

          {/* Right: Notifications + User */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, ml: 'auto' }}>
            <IconButton color="inherit" size="medium" sx={{ position: 'relative' }} aria-label="Notifications">
              <NotificationsIcon />
              <Box
                sx={{
                  position: 'absolute',
                  top: 6,
                  right: 6,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: 'error.main',
                }}
              />
            </IconButton>
            <IconButton
              onClick={(e) => setAnchorEl(e.currentTarget)}
              color="inherit"
              sx={{ ml: 0.5 }}
              aria-label="User menu"
            >
              <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
                {user?.name?.substring(0, 2).toUpperCase()}
              </Avatar>
            </IconButton>
            <IconButton
              color="inherit"
              onClick={() => setMobileMenuOpen(true)}
              sx={{ display: { lg: 'none' }, ml: 0.5 }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>

        {/* Mobile: page title bar (optional - or rely on drawer) */}
        <Box sx={{ display: { xs: 'block', lg: 'none' }, px: 2, pb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {currentPageLabel} · {user?.name}
          </Typography>
        </Box>
      </AppBar>

      {/* User dropdown menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { minWidth: 240, mt: 1.5 } } }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography fontWeight="600">{user?.name}</Typography>
          <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
          <Typography variant="caption" color="primary.main" sx={{ textTransform: 'capitalize', display: 'block', mt: 0.5 }}>
            {user?.role?.replace('_', ' ')}
          </Typography>
        </Box>
        <Divider />
        <MenuItem onClick={() => { setAnchorEl(null); navigate('/dashboard'); }}>
          <ListItemIcon><PersonIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Profile</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>
          <ListItemIcon><SettingsIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
          <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>

      <MobileDrawer />

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flex: 1,
          overflow: 'auto',
          py: { xs: 2, md: 3 },
          px: { xs: 2, md: 3 },
        }}
      >
        <Outlet />
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
}
