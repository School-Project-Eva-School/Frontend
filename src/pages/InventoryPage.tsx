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
  Alert,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Add as PlusIcon,
  Download as DownloadIcon,
  Search as SearchIcon,
  Inventory as PackageIcon,
  Warning as AlertIcon,
  TrendingUp as TrendingUpIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { PageHeader, StatCard } from '@/components/layout';
import { inventoryItems } from '@/data';
import { toast } from 'sonner';

export function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [inventoryData] = useState(inventoryItems);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const filteredInventory = inventoryData.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalItems: inventoryData.length,
    inStock: inventoryData.filter((i) => i.status === 'In Stock').length,
    lowStock: inventoryData.filter((i) => i.status === 'Low Stock').length,
    totalValue: 125000,
  };

  const lowStockItems = inventoryData.filter((i) => i.status === 'Low Stock');

  const getStatusColor = (status: string): 'success' | 'warning' | 'error' => {
    if (status === 'In Stock') return 'success';
    if (status === 'Low Stock') return 'warning';
    return 'error';
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Inventory Management"
        subtitle="Track stock levels and inventory"
        actions={
          <>
            <Button variant="contained" startIcon={<PlusIcon />} onClick={() => setAddDialogOpen(true)}>
              Add Item
            </Button>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => toast.success('Export started')}
              sx={{ borderColor: 'primary.main', color: 'primary.main' }}
            >
              Export
            </Button>
          </>
        }
      />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Total Items"
            value={stats.totalItems}
            trend="+12 this month"
            trendPositive
            icon={<PackageIcon sx={{ fontSize: 28 }} />}
            iconColor="#3B82F6"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="In Stock"
            value={stats.inStock}
            subtitle="Available items"
            icon={<TrendingUpIcon sx={{ fontSize: 28 }} />}
            iconColor="#22C55E"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Low Stock Alerts"
            value={stats.lowStock}
            subtitle="Need reordering"
            icon={<AlertIcon sx={{ fontSize: 28 }} />}
            iconColor="#F59E0B"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Total Value"
            value={`$${stats.totalValue.toLocaleString()}`}
            subtitle="Estimated"
            icon={<PackageIcon sx={{ fontSize: 28 }} />}
            iconColor="#D4AF37"
          />
        </Grid>
      </Grid>

      <Card>
        <CardHeader
          action={
            <TextField
              size="small"
              placeholder="Search inventory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{ minWidth: { xs: '100%', sm: 240 } }}
            />
          }
          title={
            <Typography variant="h6" fontWeight="600" color="text.primary">
              Inventory Items
            </Typography>
          }
        />
        <CardContent sx={{ pt: 0 }}>
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table size={isSm ? 'medium' : 'small'} stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Item Name</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Qty</TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Unit</TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Min</TableCell>
                  <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Location</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredInventory.map((item) => (
                  <TableRow key={item.id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{item.name}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell sx={{ color: item.quantity <= item.minStock ? 'warning.main' : 'inherit', fontWeight: item.quantity <= item.minStock ? 600 : 400 }}>
                      {item.quantity}
                    </TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{item.unit}</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{item.minStock}</TableCell>
                    <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>{item.location}</TableCell>
                    <TableCell>
                      <Chip label={item.status} color={getStatusColor(item.status)} size="small" />
                    </TableCell>
                    <TableCell align="right">
                      <Button size="small" startIcon={<EditIcon />} sx={{ color: 'primary.light', minWidth: 0, mr: 0.5 }}>
                        Edit
                      </Button>
                      <Button
                        size="small"
                        onClick={() => toast.success('Reorder request sent')}
                        sx={{ color: 'primary.light', minWidth: 0 }}
                      >
                        Reorder
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {stats.lowStock > 0 && (
        <Alert
          severity="warning"
          icon={<AlertIcon />}
          sx={{
            border: '1px solid',
            borderColor: 'warning.main',
            bgcolor: 'rgba(245, 158, 11, 0.08)',
          }}
        >
          <Typography variant="subtitle2" fontWeight="600" gutterBottom>
            Low Stock Alert — {stats.lowStock} items need reordering
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
            {lowStockItems.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 1,
                  p: 1.5,
                  bgcolor: 'rgba(0,0,0,0.2)',
                  borderRadius: 1,
                }}
              >
                <Box>
                  <Typography fontWeight="500">{item.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Current: {item.quantity} {item.unit} | Min: {item.minStock} {item.unit}
                  </Typography>
                </Box>
                <Button size="small" variant="contained" onClick={() => toast.success('Purchase order created')}>
                  Reorder Now
                </Button>
              </Box>
            ))}
          </Box>
        </Alert>
      )}

      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} maxWidth="sm" fullWidth fullScreen={!isSm}>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>Add Inventory Item</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth label="Item Name" placeholder="Enter item name" />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select label="Category">
                  <MenuItem value="furniture">Furniture</MenuItem>
                  <MenuItem value="electronics">Electronics</MenuItem>
                  <MenuItem value="stationery">Stationery</MenuItem>
                  <MenuItem value="maintenance">Maintenance</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Quantity" type="number" placeholder="0" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Unit" placeholder="pcs, boxes, sets" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Minimum Stock Level" type="number" placeholder="0" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Location" placeholder="Storage location" />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => setAddDialogOpen(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={() => { toast.success('Item added successfully'); setAddDialogOpen(false); }}>
            Add to Inventory
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
