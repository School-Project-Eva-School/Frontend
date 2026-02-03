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
  Payments as DollarIcon,
  ShoppingCart as CartIcon,
  Inventory as PackageIcon,
  TrendingUp as TrendingUpIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { PageHeader, StatCard } from '@/components/layout';
import { canteenProducts, canteenSales } from '@/data';
import { toast } from 'sonner';

function TabPanel({ children, value, index }: { children: React.ReactNode; value: number; index: number }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

export function CanteenPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [productsData] = useState(canteenProducts);
  const [salesData] = useState(canteenSales);
  const [tabValue, setTabValue] = useState(0);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const filteredProducts = productsData.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    dailyRevenue: salesData.reduce((sum, s) => sum + s.total, 0),
    totalProducts: productsData.length,
    lowStock: productsData.filter((p) => p.stock < 30).length,
    todaySales: salesData.reduce((sum, s) => sum + s.quantity, 0),
  };

  const salesChartData = [
    { product: 'Sandwich', sales: 15, revenue: 75 },
    { product: 'Coffee', sales: 45, revenue: 112.5 },
    { product: 'Pizza', sales: 20, revenue: 70 },
    { product: 'Juice', sales: 25, revenue: 75 },
    { product: 'Salad', sales: 12, revenue: 54 },
  ];

  const topSelling = [
    { name: 'Coffee', sales: 45, revenue: 112.5 },
    { name: 'Orange Juice', sales: 25, revenue: 75 },
    { name: 'Pizza Slice', sales: 20, revenue: 70 },
    { name: 'Sandwich', sales: 15, revenue: 75 },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Canteen Management"
        subtitle="Manage products, sales, and inventory"
        actions={
          <Button variant="contained" startIcon={<PlusIcon />} onClick={() => setAddDialogOpen(true)}>
            Add Product
          </Button>
        }
      />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Daily Revenue"
            value={`$${stats.dailyRevenue.toFixed(2)}`}
            trend="+12% from yesterday"
            trendPositive
            icon={<DollarIcon sx={{ fontSize: 28 }} />}
            iconColor="#22C55E"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Products Sold"
            value={stats.todaySales}
            subtitle="Today"
            icon={<CartIcon sx={{ fontSize: 28 }} />}
            iconColor="#3B82F6"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Total Products"
            value={stats.totalProducts}
            subtitle="Active items"
            icon={<PackageIcon sx={{ fontSize: 28 }} />}
            iconColor="#D4AF37"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Low Stock"
            value={stats.lowStock}
            subtitle="Need restocking"
            icon={<TrendingUpIcon sx={{ fontSize: 28 }} />}
            iconColor="#F59E0B"
          />
        </Grid>
      </Grid>

      <Card>
        <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
          <Tab label="Products" />
          <Tab label="Sales" />
          <Tab label="Analytics" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <CardHeader
            sx={{ pb: 0 }}
            action={
              <TextField
                size="small"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: { xs: '100%', sm: 220 } }}
              />
            }
            title={
              <Typography variant="h6" fontWeight="600" color="text.primary">
                Product Inventory
              </Typography>
            }
          />
          <CardContent sx={{ pt: 2 }}>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Product</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Price</TableCell>
                    <TableCell>Stock</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Unit</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell>${product.price.toFixed(2)}</TableCell>
                      <TableCell sx={{ color: product.stock < 30 ? 'warning.main' : 'inherit', fontWeight: product.stock < 30 ? 600 : 400 }}>
                        {product.stock}
                      </TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{product.unit}</TableCell>
                      <TableCell>
                        <Chip label={product.status} color={product.stock < 30 ? 'warning' : 'success'} size="small" />
                      </TableCell>
                      <TableCell align="right">
                        <Button size="small" startIcon={<EditIcon />} sx={{ color: 'primary.light', minWidth: 0 }}>
                          Edit
                        </Button>
                        <Button size="small" sx={{ color: 'primary.light', minWidth: 0 }}>Restock</Button>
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
            title={
              <Typography variant="h6" fontWeight="600" color="text.primary">
                Sales Transactions
              </Typography>
            }
          />
          <CardContent sx={{ pt: 0 }}>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Product</TableCell>
                    <TableCell>Qty</TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Unit Price</TableCell>
                    <TableCell>Total</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Sold By</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {salesData.map((sale) => (
                    <TableRow key={sale.id} hover>
                      <TableCell>{sale.date}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{sale.product}</TableCell>
                      <TableCell>{sale.quantity}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>${sale.unitPrice.toFixed(2)}</TableCell>
                      <TableCell sx={{ fontWeight: 600, color: 'success.main' }}>${sale.total.toFixed(2)}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{sale.soldBy}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <CardContent>
            <Typography variant="h6" fontWeight="600" gutterBottom color="text.primary">
              Sales by Product
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={salesChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,175,55,0.2)" />
                <XAxis dataKey="product" stroke="rgba(255,255,255,0.7)" />
                <YAxis stroke="rgba(255,255,255,0.7)" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(18,18,18,0.95)', border: '1px solid rgba(212,175,55,0.3)' }} />
                <Legend />
                <Bar dataKey="sales" fill="#3b82f6" name="Units Sold" />
                <Bar dataKey="revenue" fill="#10b981" name="Revenue ($)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
          <Grid container spacing={2} sx={{ px: 2, pb: 2 }}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined" sx={{ borderColor: 'primary.main' }}>
                <CardHeader title={<Typography variant="subtitle1" fontWeight="600">Top Selling</Typography>} />
                <CardContent sx={{ pt: 0 }}>
                  {topSelling.map((item, i) => (
                    <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, borderBottom: i < topSelling.length - 1 ? 1 : 0, borderColor: 'divider' }}>
                      <Box>
                        <Typography fontWeight="500">{item.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{item.sales} units sold</Typography>
                      </Box>
                      <Typography fontWeight="600" color="success.main">${item.revenue.toFixed(2)}</Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined" sx={{ borderColor: 'primary.main' }}>
                <CardHeader title={<Typography variant="subtitle1" fontWeight="600">Revenue Summary</Typography>} />
                <CardContent sx={{ pt: 0 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5, bgcolor: 'action.hover', borderRadius: 1, mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">Today</Typography>
                    <Typography fontWeight="600">${stats.dailyRevenue.toFixed(2)}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5, bgcolor: 'rgba(34,197,94,0.1)', borderRadius: 1, mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">Weekly</Typography>
                    <Typography fontWeight="600" color="success.main">$3,456.50</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5, bgcolor: 'rgba(212,175,55,0.1)', borderRadius: 1 }}>
                    <Typography variant="body2" color="text.secondary">Monthly</Typography>
                    <Typography fontWeight="600" color="primary.main">$14,890.00</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>
      </Card>

      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} maxWidth="xs" fullWidth fullScreen={!isSm}>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>Add New Product</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth label="Product Name" placeholder="Enter product name" />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select label="Category">
                  <MenuItem value="food">Food</MenuItem>
                  <MenuItem value="beverage">Beverage</MenuItem>
                  <MenuItem value="snack">Snack</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Price" type="number" inputProps={{ step: 0.01 }} placeholder="0.00" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Initial Stock" type="number" placeholder="0" />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => setAddDialogOpen(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={() => { toast.success('Product added successfully'); setAddDialogOpen(false); }}>
            Add Product
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
