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
  Tabs,
  Tab,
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
  ShoppingCart as CartIcon,
  People as UsersIcon,
  TrendingUp as TrendingUpIcon,
  Schedule as ClockIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { PageHeader, StatCard } from '@/components/layout';
import { suppliers, purchaseOrders } from '@/data';
import { toast } from 'sonner';

function TabPanel({ children, value, index }: { children: React.ReactNode; value: number; index: number }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

export function ProcurementPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [suppliersData] = useState(suppliers);
  const [ordersData] = useState(purchaseOrders);
  const [tabValue, setTabValue] = useState(0);
  const [poDialogOpen, setPoDialogOpen] = useState(false);
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const filteredSuppliers = suppliersData.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalSuppliers: suppliersData.length,
    activePOs: ordersData.filter((o) => o.status !== 'Delivered').length,
    totalSpend: ordersData.reduce((sum, o) => sum + o.amount, 0),
    pendingApproval: ordersData.filter((o) => o.status === 'Pending').length,
  };

  const getOrderStatusColor = (status: string): 'success' | 'info' | 'warning' | 'default' => {
    if (status === 'Delivered') return 'success';
    if (status === 'In Transit') return 'info';
    if (status === 'Processing') return 'default';
    return 'warning';
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Procurement"
        subtitle="Manage suppliers and purchase orders"
        actions={
          <Button variant="contained" startIcon={<PlusIcon />} onClick={() => setPoDialogOpen(true)}>
            New Purchase Order
          </Button>
        }
      />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Total Suppliers" value={stats.totalSuppliers} subtitle="All active" icon={<UsersIcon sx={{ fontSize: 28 }} />} iconColor="#3B82F6" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Active Orders" value={stats.activePOs} subtitle="In progress" icon={<CartIcon sx={{ fontSize: 28 }} />} iconColor="#D4AF37" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Total Spend" value={`$${stats.totalSpend.toLocaleString()}`} subtitle="This month" icon={<TrendingUpIcon sx={{ fontSize: 28 }} />} iconColor="#8B5CF6" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Pending" value={stats.pendingApproval} subtitle="Awaiting approval" icon={<ClockIcon sx={{ fontSize: 28 }} />} iconColor="#F59E0B" />
        </Grid>
      </Grid>

      <Card>
        <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
          <Tab label="Purchase Orders" />
          <Tab label="Suppliers" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <CardHeader title={<Typography variant="h6" fontWeight="600" color="text.primary">Purchase Orders</Typography>} />
          <CardContent sx={{ pt: 0 }}>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Order ID</TableCell>
                    <TableCell>Supplier</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Date</TableCell>
                    <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Items</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Delivery</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {ordersData.map((order) => (
                    <TableRow key={order.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{order.id}</TableCell>
                      <TableCell>{order.supplier}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{order.date}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>{order.items}</TableCell>
                      <TableCell>${order.amount.toLocaleString()}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{order.deliveryDate}</TableCell>
                      <TableCell><Chip label={order.status} color={getOrderStatusColor(order.status)} size="small" /></TableCell>
                      <TableCell align="right">
                        <Button size="small" sx={{ color: 'primary.light', minWidth: 0, mr: 0.5 }}>View</Button>
                        {order.status === 'Pending' && (
                          <Button size="small" onClick={() => toast.success('Order approved')} sx={{ color: 'success.main', minWidth: 0 }}>Approve</Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <CardHeader
            action={
              <TextField
                size="small"
                placeholder="Search suppliers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment> }}
                sx={{ minWidth: { xs: '100%', sm: 220 } }}
              />
            }
            title={<Typography variant="h6" fontWeight="600" color="text.primary">Supplier Directory</Typography>}
          />
          <CardContent sx={{ pt: 0 }}>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Company</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Contact</TableCell>
                    <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Email</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Rating</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredSuppliers.map((supplier) => (
                    <TableRow key={supplier.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{supplier.name}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{supplier.contact}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>{supplier.email}</TableCell>
                      <TableCell>{supplier.category}</TableCell>
                      <TableCell>★ {supplier.rating}</TableCell>
                      <TableCell><Chip label={supplier.status} color="success" size="small" /></TableCell>
                      <TableCell align="right">
                        <Button size="small" startIcon={<ViewIcon />} sx={{ color: 'primary.light', minWidth: 0, mr: 0.5 }}>View</Button>
                        <Button size="small" startIcon={<EditIcon />} sx={{ color: 'primary.light', minWidth: 0 }}>Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </TabPanel>
      </Card>

      <Dialog open={poDialogOpen} onClose={() => setPoDialogOpen(false)} maxWidth="sm" fullWidth fullScreen={!isSm}>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>Create Purchase Order</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Supplier</InputLabel>
                <Select label="Supplier">
                  {suppliersData.map((s) => (
                    <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Items" placeholder="Enter items to be purchased" multiline rows={3} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Amount" type="number" placeholder="0.00" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Expected Delivery" type="date" InputLabelProps={{ shrink: true }} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => setPoDialogOpen(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={() => { toast.success('Purchase order created'); setPoDialogOpen(false); }}>Create Order</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
