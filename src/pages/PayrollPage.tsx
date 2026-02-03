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
  Download as DownloadIcon,
  Search as SearchIcon,
  Payments as DollarIcon,
  Description as FileTextIcon,
  Warning as AlertIcon,
  TrendingUp as TrendingUpIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import { PageHeader, StatCard } from '@/components/layout';
import { payroll } from '@/data';
import { toast } from 'sonner';

export function PayrollPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [payrollData] = useState(payroll);
  const [processDialogOpen, setProcessDialogOpen] = useState(false);
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const filteredPayroll = payrollData.filter(
    (record) =>
      record.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.month.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalPayroll: payrollData.reduce((sum, p) => sum + p.netSalary, 0),
    paidRecords: payrollData.filter((p) => p.status === 'Paid').length,
    pendingRecords: payrollData.filter((p) => p.status === 'Pending').length,
    totalDeductions: payrollData.reduce((sum, p) => sum + p.deductions, 0),
  };

  const totalBasic = payrollData.reduce((sum, p) => sum + p.basicSalary, 0);
  const totalAllowances = payrollData.reduce((sum, p) => sum + p.allowances, 0);
  const totalOvertime = payrollData.reduce((sum, p) => sum + p.overtime, 0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Payroll Management"
        subtitle="Manage salary, deductions, and payments"
        actions={
          <>
            <Button variant="contained" startIcon={<PlusIcon />} onClick={() => setProcessDialogOpen(true)}>
              Process Payroll
            </Button>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => toast.success('Export started')}
              sx={{ borderColor: 'primary.main', color: 'primary.main' }}
            >
              Export Report
            </Button>
          </>
        }
      />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Total Payroll"
            value={`$${stats.totalPayroll.toLocaleString()}`}
            trend="+2.5% from last month"
            trendPositive
            icon={<DollarIcon sx={{ fontSize: 28 }} />}
            iconColor="#8B5CF6"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Paid Records"
            value={stats.paidRecords}
            subtitle="Completed"
            icon={<FileTextIcon sx={{ fontSize: 28 }} />}
            iconColor="#22C55E"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Pending"
            value={stats.pendingRecords}
            subtitle="Awaiting payment"
            icon={<AlertIcon sx={{ fontSize: 28 }} />}
            iconColor="#F59E0B"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Deductions"
            value={`$${stats.totalDeductions.toLocaleString()}`}
            subtitle="Total"
            icon={<TrendingUpIcon sx={{ fontSize: 28 }} />}
            iconColor="#EF4444"
          />
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} lg={8}>
          <Card>
            <CardHeader
              action={
                <TextField
                  size="small"
                  placeholder="Search payroll..."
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
                  Payroll Records
                </Typography>
              }
            />
            <CardContent sx={{ pt: 0 }}>
              <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Month</TableCell>
                      <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Basic</TableCell>
                      <TableCell>Net Salary</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredPayroll.map((record) => (
                      <TableRow key={record.id} hover>
                        <TableCell sx={{ fontWeight: 600 }}>{record.employeeName}</TableCell>
                        <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{record.month}</TableCell>
                        <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>
                          ${record.basicSalary.toLocaleString()}
                        </TableCell>
                        <TableCell sx={{ fontWeight: 600 }}>${record.netSalary.toLocaleString()}</TableCell>
                        <TableCell>
                          <Chip
                            label={record.status}
                            color={record.status === 'Paid' ? 'success' : 'warning'}
                            size="small"
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Button size="small" sx={{ color: 'primary.light', minWidth: 0, mr: 0.5 }}>
                            View
                          </Button>
                          {record.status === 'Pending' && (
                            <Button
                              size="small"
                              onClick={() => toast.success('Payment processed')}
                              sx={{ color: 'success.main', minWidth: 0 }}
                            >
                              Pay
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title={
                <Typography variant="h6" fontWeight="600" color="text.primary">
                  Salary Breakdown
                </Typography>
              }
            />
            <CardContent sx={{ pt: 0 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5, bgcolor: 'action.hover', borderRadius: 1 }}>
                  <Typography variant="body2" color="text.secondary">Total Basic</Typography>
                  <Typography fontWeight="600">${totalBasic.toLocaleString()}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5, bgcolor: 'rgba(34,197,94,0.1)', borderRadius: 1 }}>
                  <Typography variant="body2" color="text.secondary">Allowances</Typography>
                  <Typography fontWeight="600" color="success.main">+${totalAllowances.toLocaleString()}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5, bgcolor: 'rgba(59,130,246,0.1)', borderRadius: 1 }}>
                  <Typography variant="body2" color="text.secondary">Overtime</Typography>
                  <Typography fontWeight="600" color="info.main">
                    +${payrollData.reduce((s, p) => s + p.overtime, 0).toLocaleString()}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5, bgcolor: 'rgba(239,68,68,0.1)', borderRadius: 1 }}>
                  <Typography variant="body2" color="text.secondary">Deductions</Typography>
                  <Typography fontWeight="600" color="error.main">-${stats.totalDeductions.toLocaleString()}</Typography>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    p: 2,
                    border: '2px solid',
                    borderColor: 'primary.main',
                    borderRadius: 1,
                    mt: 1,
                  }}
                >
                  <Typography fontWeight="700" color="primary.main">Net Total</Typography>
                  <Typography variant="h6" fontWeight="700" color="primary.main">
                    ${stats.totalPayroll.toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={processDialogOpen} onClose={() => setProcessDialogOpen(false)} maxWidth="sm" fullWidth fullScreen={!isSm}>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>Process Payroll</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Employee</InputLabel>
                <Select label="Employee">
                  <MenuItem value="1">John Smith</MenuItem>
                  <MenuItem value="2">Jane Doe</MenuItem>
                  <MenuItem value="3">Bob Johnson</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Month" type="month" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Basic Salary" type="number" placeholder="0.00" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Allowances" type="number" placeholder="0.00" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Deductions" type="number" placeholder="0.00" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Overtime" type="number" placeholder="0.00" />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => setProcessDialogOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              toast.success('Payroll processed successfully');
              setProcessDialogOpen(false);
            }}
          >
            Process & Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
