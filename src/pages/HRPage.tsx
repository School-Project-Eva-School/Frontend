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
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  PersonAdd as UserPlusIcon,
  Download as DownloadIcon,
  Search as SearchIcon,
  Add as PlusIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { PageHeader, StatCard } from '@/components/layout';
import { employees, leaves } from '@/data';
import { toast } from 'sonner';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel({ children, value, index }: TabPanelProps) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

export function HRPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [employeeData] = useState(employees);
  const [leaveData] = useState(leaves);
  const [tabValue, setTabValue] = useState(0);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const filteredEmployees = employeeData.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalEmployees: employeeData.length,
    activeEmployees: employeeData.filter((e) => e.status === 'Active').length,
    pendingLeaves: leaveData.filter((l) => l.status === 'Pending').length,
    newHires: 5,
  };

  const getStatusColor = (status: string): 'success' | 'warning' | 'error' | 'default' => {
    if (status === 'Approved' || status === 'Active') return 'success';
    if (status === 'Pending') return 'warning';
    if (status === 'Rejected') return 'error';
    return 'default';
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Human Resources"
        subtitle="Manage employees, leaves, and HR operations"
        actions={
          <>
            <Button
              variant="contained"
              startIcon={<UserPlusIcon />}
              onClick={() => setAddDialogOpen(true)}
              sx={{ whiteSpace: 'nowrap' }}
            >
              Add Employee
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
            title="Total Employees"
            value={stats.totalEmployees}
            trend="+5 this month"
            trendPositive
            icon={<UserPlusIcon sx={{ fontSize: 28 }} />}
            iconColor="#3B82F6"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Active Staff"
            value={stats.activeEmployees}
            subtitle="Currently working"
            icon={<UserPlusIcon sx={{ fontSize: 28 }} />}
            iconColor="#22C55E"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Pending Leaves"
            value={stats.pendingLeaves}
            subtitle="Awaiting approval"
            icon={<PlusIcon sx={{ fontSize: 28 }} />}
            iconColor="#F59E0B"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="New Hires"
            value={stats.newHires}
            subtitle="This month"
            icon={<PlusIcon sx={{ fontSize: 28 }} />}
            iconColor="#D4AF37"
          />
        </Grid>
      </Grid>

      <Card>
        <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
          <Tab label="Employees" />
          <Tab label="Leave Management" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <CardHeader
            sx={{ pb: 0 }}
            action={
              <TextField
                size="small"
                placeholder="Search employees..."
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
                Employee Directory
              </Typography>
            }
          />
          <CardContent sx={{ pt: 2 }}>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Email</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Position</TableCell>
                    <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Join Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredEmployees.map((employee) => (
                    <TableRow key={employee.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{employee.name}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{employee.email}</TableCell>
                      <TableCell>{employee.department}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>{employee.position}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>{employee.joinDate}</TableCell>
                      <TableCell>
                        <Chip label={employee.status} color="success" size="small" />
                      </TableCell>
                      <TableCell align="right">
                        <Button size="small" startIcon={<ViewIcon />} sx={{ color: 'primary.light', minWidth: 0, mr: 0.5 }}>
                          View
                        </Button>
                        <Button size="small" startIcon={<EditIcon />} sx={{ color: 'primary.light', minWidth: 0 }}>
                          Edit
                        </Button>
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
            sx={{ pb: 0 }}
            action={
              <Button variant="contained" size="small" startIcon={<PlusIcon />}>
                New Leave Request
              </Button>
            }
            title={
              <Typography variant="h6" fontWeight="600" color="text.primary">
                Leave Requests
              </Typography>
            }
          />
          <CardContent sx={{ pt: 2 }}>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Employee</TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Leave Type</TableCell>
                    <TableCell>Start</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>End</TableCell>
                    <TableCell>Days</TableCell>
                    <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Reason</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {leaveData.map((leave) => (
                    <TableRow key={leave.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{leave.employeeName}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{leave.leaveType}</TableCell>
                      <TableCell>{leave.startDate}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{leave.endDate}</TableCell>
                      <TableCell>{leave.days}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>{leave.reason}</TableCell>
                      <TableCell>
                        <Chip label={leave.status} color={getStatusColor(leave.status)} size="small" />
                      </TableCell>
                      <TableCell align="right">
                        {leave.status === 'Pending' && (
                          <>
                            <Button size="small" onClick={() => toast.success('Leave approved')} sx={{ color: 'success.main', minWidth: 0, mr: 0.5 }}>
                              Approve
                            </Button>
                            <Button size="small" onClick={() => toast.error('Leave rejected')} sx={{ color: 'error.main', minWidth: 0 }}>
                              Reject
                            </Button>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </TabPanel>
      </Card>

      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} maxWidth="sm" fullWidth fullScreen={!isSm}>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>Add New Employee</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Full Name" placeholder="Enter full name" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Email" type="email" placeholder="email@school.com" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Phone" placeholder="+1234567890" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select label="Department" defaultValue="">
                  <MenuItem value="it">IT</MenuItem>
                  <MenuItem value="hr">HR</MenuItem>
                  <MenuItem value="finance">Finance</MenuItem>
                  <MenuItem value="admin">Administration</MenuItem>
                  <MenuItem value="maintenance">Maintenance</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Position" placeholder="Job title" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Join Date" type="date" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Salary" type="number" placeholder="0.00" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select label="Status" defaultValue="">
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                  <MenuItem value="on-leave">On Leave</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => setAddDialogOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button variant="contained" onClick={() => { toast.success('Employee added successfully'); setAddDialogOpen(false); }}>
            Add Employee
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
