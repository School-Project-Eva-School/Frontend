import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Add as PlusIcon,
  Search as SearchIcon,
  BusinessCenter as BriefcaseIcon,
  Person as UserCheckIcon,
  Warning as AlertIcon,
  CheckCircle as CheckCircleIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import { PageHeader, StatCard } from '@/components/layout';
import { assets } from '@/data';
import { toast } from 'sonner';

export function AssetsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [assetsData] = useState(assets);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const filteredAssets = assetsData.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.assetTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.assignedTo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalAssets: assetsData.length,
    assigned: assetsData.filter((a) => a.status === 'Assigned').length,
    available: assetsData.filter((a) => a.status === 'Available').length,
    underRepair: assetsData.filter((a) => a.status === 'Under Repair').length,
  };

  const getStatusColor = (status: string): 'success' | 'warning' | 'default' => {
    if (status === 'Assigned') return 'default';
    if (status === 'Available') return 'success';
    return 'warning';
  };

  const recentHistory = [
    { asset: 'Laptop - Dell Latitude', employee: 'John Smith', action: 'Assigned', date: '2023-01-15' },
    { asset: 'Projector - Epson', employee: 'Jane Doe', action: 'Assigned', date: '2023-03-20' },
    { asset: 'Scanner - Canon', employee: 'Alice Williams', action: 'Returned', date: '2024-12-10' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Assets & Custody"
        subtitle="Track asset assignments and custody"
        actions={
          <Button variant="contained" startIcon={<PlusIcon />} onClick={() => setAddDialogOpen(true)}>
            Add Asset
          </Button>
        }
      />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Total Assets" value={stats.totalAssets} subtitle="All items" icon={<BriefcaseIcon sx={{ fontSize: 28 }} />} iconColor="#3B82F6" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Assigned" value={stats.assigned} subtitle="In use" icon={<UserCheckIcon sx={{ fontSize: 28 }} />} iconColor="#D4AF37" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Available" value={stats.available} subtitle="Ready to assign" icon={<CheckCircleIcon sx={{ fontSize: 28 }} />} iconColor="#22C55E" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Under Repair" value={stats.underRepair} subtitle="Being serviced" icon={<AlertIcon sx={{ fontSize: 28 }} />} iconColor="#F59E0B" />
        </Grid>
      </Grid>

      <Card>
        <CardHeader
          action={
            <TextField
              size="small"
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment> }}
              sx={{ minWidth: { xs: '100%', sm: 240 } }}
            />
          }
          title={<Typography variant="h6" fontWeight="600" color="text.primary">Asset Registry</Typography>}
        />
        <CardContent sx={{ pt: 0 }}>
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table size={isSm ? 'medium' : 'small'} stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Asset Name</TableCell>
                  <TableCell>Tag</TableCell>
                  <TableCell>Assigned To</TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Department</TableCell>
                  <TableCell>Condition</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAssets.map((asset) => (
                  <TableRow key={asset.id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{asset.name}</TableCell>
                    <TableCell><Chip label={asset.assetTag} size="small" variant="outlined" sx={{ fontFamily: 'monospace' }} /></TableCell>
                    <TableCell>{asset.assignedTo}</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{asset.department}</TableCell>
                    <TableCell><Chip label={asset.condition} size="small" color={asset.condition === 'Excellent' ? 'success' : asset.condition === 'Good' ? 'info' : 'warning'} /></TableCell>
                    <TableCell><Chip label={asset.status} color={getStatusColor(asset.status)} size="small" /></TableCell>
                    <TableCell align="right">
                      <Button size="small" sx={{ color: 'primary.light', minWidth: 0, mr: 0.5 }}>{asset.status === 'Assigned' ? 'Return' : 'Assign'}</Button>
                      <Button size="small" startIcon={<ViewIcon />} sx={{ color: 'primary.light', minWidth: 0 }}>View</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title={<Typography variant="h6" fontWeight="600" color="text.primary">Recent Assignment History</Typography>} />
        <CardContent sx={{ pt: 0 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {recentHistory.map((h, i) => (
              <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ p: 1, borderRadius: 1, bgcolor: h.action === 'Assigned' ? 'rgba(34,197,94,0.2)' : 'rgba(59,130,246,0.2)' }}>
                    <BriefcaseIcon sx={{ color: h.action === 'Assigned' ? 'success.main' : 'info.main' }} />
                  </Box>
                  <Box>
                    <Typography fontWeight="500">{h.asset}</Typography>
                    <Typography variant="caption" color="text.secondary">{h.action} to {h.employee} on {h.date}</Typography>
                  </Box>
                </Box>
                <Chip label={h.action} color={h.action === 'Assigned' ? 'success' : 'info'} size="small" />
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>

      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} maxWidth="xs" fullWidth fullScreen={!isSm}>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>Add New Asset</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}><TextField fullWidth label="Asset Name" placeholder="Enter asset name" /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Asset Tag" placeholder="e.g., AST-001" /></Grid>
            <Grid item xs={12}><FormControl fullWidth><InputLabel>Condition</InputLabel><Select label="Condition"><MenuItem value="excellent">Excellent</MenuItem><MenuItem value="good">Good</MenuItem><MenuItem value="fair">Fair</MenuItem><MenuItem value="poor">Poor</MenuItem></Select></FormControl></Grid>
            <Grid item xs={12}><FormControl fullWidth><InputLabel>Status</InputLabel><Select label="Status"><MenuItem value="available">Available</MenuItem><MenuItem value="assigned">Assigned</MenuItem><MenuItem value="repair">Under Repair</MenuItem></Select></FormControl></Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => setAddDialogOpen(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={() => { toast.success('Asset added successfully'); setAddDialogOpen(false); }}>Add Asset</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
