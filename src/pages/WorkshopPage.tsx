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
  Build as WrenchIcon,
  Warning as AlertIcon,
  CheckCircle as CheckCircleIcon,
  Timeline as ActivityIcon,
  Edit as EditIcon,
} from '@mui/icons-material';
import { PageHeader, StatCard } from '@/components/layout';
import { workshopEquipment, workshopActivities } from '@/data';
import { toast } from 'sonner';

function TabPanel({ children, value, index }: { children: React.ReactNode; value: number; index: number }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ pt: 2 }}>{children}</Box>}
    </div>
  );
}

export function WorkshopPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [equipmentData] = useState(workshopEquipment);
  const [activitiesData] = useState(workshopActivities);
  const [tabValue, setTabValue] = useState(0);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const filteredEquipment = equipmentData.filter(
    (e) =>
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalEquipment: equipmentData.length,
    operational: equipmentData.filter((e) => e.status === 'Operational').length,
    underMaintenance: equipmentData.filter((e) => e.status === 'Under Maintenance').length,
    activitiesCompleted: activitiesData.filter((a) => a.status === 'Completed').length,
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Workshop Management"
        subtitle="Manage equipment and workshop activities"
        actions={
          <Button variant="contained" startIcon={<PlusIcon />} onClick={() => setAddDialogOpen(true)}>
            Add Equipment
          </Button>
        }
      />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Total Equipment" value={stats.totalEquipment} subtitle="All items" icon={<WrenchIcon sx={{ fontSize: 28 }} />} iconColor="#3B82F6" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Operational" value={stats.operational} subtitle="Ready to use" icon={<CheckCircleIcon sx={{ fontSize: 28 }} />} iconColor="#22C55E" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Under Maintenance" value={stats.underMaintenance} subtitle="In service" icon={<AlertIcon sx={{ fontSize: 28 }} />} iconColor="#F59E0B" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Completed Activities" value={stats.activitiesCompleted} subtitle="This week" icon={<ActivityIcon sx={{ fontSize: 28 }} />} iconColor="#D4AF37" />
        </Grid>
      </Grid>

      <Card>
        <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)} sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}>
          <Tab label="Equipment" />
          <Tab label="Activities" />
          <Tab label="Maintenance Schedule" />
        </Tabs>

        <TabPanel value={tabValue} index={0}>
          <CardHeader
            action={
              <TextField
                size="small"
                placeholder="Search equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment> }}
                sx={{ minWidth: { xs: '100%', sm: 220 } }}
              />
            }
            title={<Typography variant="h6" fontWeight="600" color="text.primary">Equipment Inventory</Typography>}
          />
          <CardContent sx={{ pt: 0 }}>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Equipment</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Condition</TableCell>
                    <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>Location</TableCell>
                    <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>Next Maintenance</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredEquipment.map((equipment) => (
                    <TableRow key={equipment.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{equipment.name}</TableCell>
                      <TableCell>{equipment.type}</TableCell>
                      <TableCell><Chip label={equipment.condition} size="small" color={equipment.condition === 'Excellent' ? 'success' : equipment.condition === 'Good' ? 'info' : 'warning'} /></TableCell>
                      <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{equipment.location}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', lg: 'table-cell' } }}>{equipment.nextMaintenance}</TableCell>
                      <TableCell><Chip label={equipment.status} color={equipment.status === 'Operational' ? 'success' : 'warning'} size="small" /></TableCell>
                      <TableCell align="right">
                        <Button size="small" sx={{ color: 'primary.light', minWidth: 0, mr: 0.5 }}>View</Button>
                        <Button size="small" onClick={() => toast.success('Maintenance scheduled')} sx={{ color: 'primary.light', minWidth: 0 }}>Maintain</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <CardHeader title={<Typography variant="h6" fontWeight="600" color="text.primary">Workshop Activities</Typography>} />
          <CardContent sx={{ pt: 0 }}>
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size={isSm ? 'medium' : 'small'} stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Equipment</TableCell>
                    <TableCell>Activity</TableCell>
                    <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Supervisor</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Duration</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {activitiesData.map((activity) => (
                    <TableRow key={activity.id} hover>
                      <TableCell sx={{ fontWeight: 600 }}>{activity.equipment}</TableCell>
                      <TableCell>{activity.activity}</TableCell>
                      <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{activity.supervisor}</TableCell>
                      <TableCell>{activity.date}</TableCell>
                      <TableCell>{activity.duration}</TableCell>
                      <TableCell><Chip label={activity.status} color={activity.status === 'Completed' ? 'success' : 'info'} size="small" /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <Card sx={{ mx: 2, mb: 2 }}>
            <CardContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {equipmentData.map((equipment) => (
                <Box
                  key={equipment.id}
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 1,
                    p: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 1,
                    bgcolor: equipment.status === 'Operational' ? 'rgba(34,197,94,0.06)' : 'rgba(245,158,11,0.06)',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ p: 1, borderRadius: 1, bgcolor: equipment.status === 'Operational' ? 'success.main' : 'warning.main', color: 'primary.contrastText' }}>
                      <WrenchIcon sx={{ fontSize: 24 }} />
                    </Box>
                    <Box>
                      <Typography fontWeight="600">{equipment.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        Last: {equipment.lastMaintenance} | Next: {equipment.nextMaintenance}
                      </Typography>
                    </Box>
                  </Box>
                  <Button variant="outlined" size="small" onClick={() => toast.success('Maintenance scheduled')} sx={{ borderColor: 'primary.main', color: 'primary.main' }}>
                    Schedule
                  </Button>
                </Box>
              ))}
            </Box>
            </CardContent>
          </Card>
        </TabPanel>
      </Card>

      <Dialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} maxWidth="xs" fullWidth fullScreen={!isSm}>
        <DialogTitle sx={{ borderBottom: 1, borderColor: 'divider' }}>Add New Equipment</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}><TextField fullWidth label="Equipment Name" placeholder="Enter equipment name" /></Grid>
            <Grid item xs={12}>
              <FormControl fullWidth><InputLabel>Type</InputLabel><Select label="Type"><MenuItem value="heavy">Heavy Machinery</MenuItem><MenuItem value="power">Power Tools</MenuItem><MenuItem value="welding">Welding</MenuItem><MenuItem value="other">Other</MenuItem></Select></FormControl>
            </Grid>
            <Grid item xs={12}><TextField fullWidth label="Location" placeholder="Workshop location" /></Grid>
            <Grid item xs={12}>
              <FormControl fullWidth><InputLabel>Condition</InputLabel><Select label="Condition"><MenuItem value="excellent">Excellent</MenuItem><MenuItem value="good">Good</MenuItem><MenuItem value="fair">Fair</MenuItem><MenuItem value="poor">Poor</MenuItem></Select></FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => setAddDialogOpen(false)} color="inherit">Cancel</Button>
          <Button variant="contained" onClick={() => { toast.success('Equipment added successfully'); setAddDialogOpen(false); }}>Add Equipment</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
