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
  Schedule as PlusIcon,
  Download as DownloadIcon,
  Search as SearchIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as XCircleIcon,
  AccessTime as ClockIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { PageHeader, StatCard } from '@/components/layout';
import { attendance as mockAttendance } from '@/data';
import { toast } from 'sonner';

export function AttendancePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [attendanceData] = useState(mockAttendance);
  const [markDialogOpen, setMarkDialogOpen] = useState(false);
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const filteredAttendance = attendanceData.filter((record) => {
    const matchesSearch =
      record.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' || record.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const stats = {
    present: attendanceData.filter((a) => a.status === 'Present').length,
    late: attendanceData.filter((a) => a.status === 'Late').length,
    absent: attendanceData.filter((a) => a.status === 'Absent').length,
    total: attendanceData.length,
  };

  const getStatusColor = (status: string): 'success' | 'warning' | 'error' => {
    if (status === 'Present') return 'success';
    if (status === 'Late') return 'warning';
    return 'error';
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Attendance Management"
        subtitle="Track and manage staff attendance"
        actions={
          <>
            <Button variant="contained" startIcon={<PlusIcon />} onClick={() => setMarkDialogOpen(true)}>
              Mark Attendance
            </Button>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => toast.success('Attendance report exported successfully')}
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
            title="Total Staff"
            value={stats.total}
            icon={<ClockIcon sx={{ fontSize: 28 }} />}
            iconColor="#3B82F6"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Present"
            value={stats.present}
            icon={<CheckCircleIcon sx={{ fontSize: 28 }} />}
            iconColor="#22C55E"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Late"
            value={stats.late}
            icon={<ClockIcon sx={{ fontSize: 28 }} />}
            iconColor="#F59E0B"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="Absent"
            value={stats.absent}
            icon={<XCircleIcon sx={{ fontSize: 28 }} />}
            iconColor="#EF4444"
          />
        </Grid>
      </Grid>

      <Card>
        <CardHeader
          sx={{ flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'stretch', gap: 2 }}
          title={
            <Typography variant="h6" fontWeight="600" color="text.primary">
              Attendance Records
            </Typography>
          }
          action={
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignSelf: 'stretch' }}>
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
                sx={{ minWidth: { xs: '100%', sm: 200 } }}
              />
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Status</InputLabel>
                <Select value={statusFilter} label="Status" onChange={(e) => setStatusFilter(e.target.value)}>
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="present">Present</MenuItem>
                  <MenuItem value="late">Late</MenuItem>
                  <MenuItem value="absent">Absent</MenuItem>
                </Select>
              </FormControl>
            </Box>
          }
        />
        <CardContent sx={{ pt: 0 }}>
          <TableContainer sx={{ overflowX: 'auto' }}>
            <Table size={isSm ? 'medium' : 'small'} stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Employee</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Date</TableCell>
                  <TableCell>Check In</TableCell>
                  <TableCell>Check Out</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAttendance.map((record) => (
                  <TableRow key={record.id} hover>
                    <TableCell sx={{ fontWeight: 600 }}>{record.employeeName}</TableCell>
                    <TableCell>{record.department}</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{record.date}</TableCell>
                    <TableCell>{record.checkIn}</TableCell>
                    <TableCell>{record.checkOut}</TableCell>
                    <TableCell>
                      <Chip label={record.status} color={getStatusColor(record.status)} size="small" />
                    </TableCell>
                    <TableCell align="right">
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
      </Card>

      <Dialog open={markDialogOpen} onClose={() => setMarkDialogOpen(false)} maxWidth="xs" fullWidth fullScreen={!isSm}>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>Mark Attendance</DialogTitle>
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
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select label="Status">
                  <MenuItem value="present">Present</MenuItem>
                  <MenuItem value="late">Late</MenuItem>
                  <MenuItem value="absent">Absent</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Check In Time" type="time" InputLabelProps={{ shrink: true }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Check Out Time" type="time" InputLabelProps={{ shrink: true }} />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => setMarkDialogOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              toast.success('Attendance marked successfully');
              setMarkDialogOpen(false);
            }}
          >
            Save Attendance
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
