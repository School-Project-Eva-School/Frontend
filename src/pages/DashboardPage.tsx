import { useAuthStore } from '@/store/authStore';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  type SxProps,
  type Theme,
} from '@mui/material';
import {
  People as UsersIcon,
  Schedule as ClockIcon,
  Payments as DollarIcon,
  Inventory as PackageIcon,
  TrendingUp as TrendingUpIcon,
  Warning as AlertIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as XCircleIcon,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { WelcomeCard } from '@/components/WelcomeCard';

const attendanceData = [
  { day: 'Mon', present: 85, absent: 5, late: 10 },
  { day: 'Tue', present: 88, absent: 4, late: 8 },
  { day: 'Wed', present: 82, absent: 8, late: 10 },
  { day: 'Thu', present: 90, absent: 3, late: 7 },
  { day: 'Fri', present: 87, absent: 5, late: 8 },
];

const revenueData = [
  { month: 'Jan', revenue: 12000, expenses: 8000 },
  { month: 'Feb', revenue: 15000, expenses: 9000 },
  { month: 'Mar', revenue: 13500, expenses: 8500 },
  { month: 'Apr', revenue: 16000, expenses: 9500 },
  { month: 'May', revenue: 14500, expenses: 9000 },
];

const inventoryData = [
  { category: 'Furniture', stock: 85 },
  { category: 'Electronics', stock: 65 },
  { category: 'Stationery', stock: 45 },
  { category: 'Maintenance', stock: 30 },
];

const kpiColors: Record<string, string> = {
  blue: '#3B82F6',
  green: '#10B981',
  purple: '#8B5CF6',
  orange: '#F59E0B',
  yellow: '#EAB308',
  red: '#EF4444',
  indigo: '#6366F1',
};

function KpiCard({
  title,
  value,
  change,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ sx?: SxProps<Theme> }>;
  color: string;
}) {
  return (
    <Card>
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
            <Typography variant="h5" fontWeight="bold" sx={{ mt: 0.5 }}>
              {value}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                mt: 0.5,
                color: change.startsWith('+') ? 'success.main' : 'text.secondary',
              }}
            >
              {change} from last month
            </Typography>
          </Box>
          <Box
            sx={{
              bgcolor: color,
              color: 'white',
              p: 1.25,
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon sx={{ fontSize: 28 }} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export function DashboardPage() {
  const { user } = useAuthStore();

  const getKPIs = () => {
    const common = [
      {
        title: 'Total Employees',
        value: '156',
        change: '+5',
        icon: UsersIcon,
        color: kpiColors.blue,
      },
      {
        title: 'Present Today',
        value: '142',
        change: '91%',
        icon: CheckCircleIcon,
        color: kpiColors.green,
      },
      {
        title: 'Monthly Payroll',
        value: '$245K',
        change: '+2.5%',
        icon: DollarIcon,
        color: kpiColors.purple,
      },
      {
        title: 'Low Stock Items',
        value: '8',
        change: '-2',
        icon: AlertIcon,
        color: kpiColors.orange,
      },
    ];
    switch (user?.role) {
      case 'hr_manager':
        return [
          { title: 'Total Employees', value: '156', change: '+5', icon: UsersIcon, color: kpiColors.blue },
          { title: 'Present Today', value: '142', change: '91%', icon: CheckCircleIcon, color: kpiColors.green },
          { title: 'Pending Leaves', value: '12', change: '+3', icon: ClockIcon, color: kpiColors.yellow },
          { title: 'New Hires (Month)', value: '5', change: '+2', icon: TrendingUpIcon, color: kpiColors.indigo },
        ];
      case 'finance_manager':
        return [
          { title: 'Monthly Payroll', value: '$245K', change: '+2.5%', icon: DollarIcon, color: kpiColors.purple },
          { title: 'Pending Payments', value: '8', change: '-2', icon: ClockIcon, color: kpiColors.orange },
          { title: 'Total Revenue', value: '$156K', change: '+8.2%', icon: TrendingUpIcon, color: kpiColors.green },
          { title: 'Total Expenses', value: '$98K', change: '+3.1%', icon: XCircleIcon, color: kpiColors.red },
        ];
      case 'inventory_manager':
        return [
          { title: 'Total Items', value: '456', change: '+12', icon: PackageIcon, color: kpiColors.blue },
          { title: 'Low Stock Alerts', value: '8', change: '-2', icon: AlertIcon, color: kpiColors.orange },
          { title: 'Pending Orders', value: '15', change: '+5', icon: ClockIcon, color: kpiColors.yellow },
          { title: 'Total Value', value: '$125K', change: '+6.5%', icon: DollarIcon, color: kpiColors.green },
        ];
      case 'canteen_manager':
        return [
          { title: 'Daily Revenue', value: '$856', change: '+12%', icon: DollarIcon, color: kpiColors.green },
          { title: 'Products Sold', value: '245', change: '+18', icon: PackageIcon, color: kpiColors.blue },
          { title: 'Low Stock Items', value: '5', change: '-1', icon: AlertIcon, color: kpiColors.orange },
          { title: 'Active Products', value: '48', change: '+2', icon: CheckCircleIcon, color: kpiColors.indigo },
        ];
      default:
        return common;
    }
  };

  const kpis = getKPIs();
  const showAttendanceChart =
    user?.role === 'super_admin' || user?.role === 'hr_manager' || user?.role === 'management';
  const showRevenueChart =
    user?.role === 'super_admin' || user?.role === 'finance_manager' || user?.role === 'management';
  const showInventoryChart =
    user?.role === 'super_admin' || user?.role === 'inventory_manager' || user?.role === 'management';

  const activities = [
    { action: 'New employee added', user: 'HR Manager', time: '2 hours ago', type: 'success' },
    { action: 'Payroll processed', user: 'Finance Manager', time: '5 hours ago', type: 'success' },
    { action: 'Low stock alert', user: 'System', time: '1 day ago', type: 'warning' },
    { action: 'Equipment maintenance', user: 'Workshop Supervisor', time: '2 days ago', type: 'info' },
    { action: 'Purchase order approved', user: 'Procurement Officer', time: '3 days ago', type: 'success' },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box>
        <Typography variant="h4" fontWeight="bold" color="text.primary">
          Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Overview of your school's operations
        </Typography>
      </Box>

      <WelcomeCard />

      <Grid container spacing={2}>
        {kpis.map((kpi, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <KpiCard {...kpi} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2}>
        {showAttendanceChart && (
          <Grid item xs={12} lg={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Weekly Attendance
                </Typography>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="present" fill="#10b981" name="Present" />
                    <Bar dataKey="late" fill="#f59e0b" name="Late" />
                    <Bar dataKey="absent" fill="#ef4444" name="Absent" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        )}
        {showRevenueChart && (
          <Grid item xs={12} lg={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Revenue vs Expenses
                </Typography>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name="Revenue" />
                    <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} name="Expenses" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        )}
        {showInventoryChart && (
          <Grid item xs={12} lg={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Inventory Stock Levels
                </Typography>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={inventoryData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="category" type="category" width={100} />
                    <Tooltip />
                    <Bar dataKey="stock" fill="#6366f1" name="Stock %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
        )}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Activities
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {activities.map((activity, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1.5,
                      pb: 1.5,
                      borderBottom: index < activities.length - 1 ? 1 : 0,
                      borderColor: 'divider',
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        mt: 0.75,
                        flexShrink: 0,
                        bgcolor:
                          activity.type === 'success'
                            ? 'success.main'
                            : activity.type === 'warning'
                              ? 'warning.main'
                              : 'info.main',
                      }}
                    />
                    <Box>
                      <Typography variant="body2" fontWeight="500">
                        {activity.action}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.user} · {activity.time}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Quick Actions
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={6} md={3}>
              <Box
                component="button"
                sx={{
                  width: '100%',
                  p: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                  bgcolor: 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <UsersIcon sx={{ color: 'primary.main', mb: 1, fontSize: 28 }} />
                <Typography variant="body2" fontWeight="medium">
                  Add Employee
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box
                component="button"
                sx={{
                  width: '100%',
                  p: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                  bgcolor: 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <ClockIcon sx={{ color: 'success.main', mb: 1, fontSize: 28 }} />
                <Typography variant="body2" fontWeight="medium">
                  Mark Attendance
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box
                component="button"
                sx={{
                  width: '100%',
                  p: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                  bgcolor: 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <PackageIcon sx={{ color: 'info.main', mb: 1, fontSize: 28 }} />
                <Typography variant="body2" fontWeight="medium">
                  Add Inventory
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box
                component="button"
                sx={{
                  width: '100%',
                  p: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                  bgcolor: 'transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <TrendingUpIcon sx={{ color: 'secondary.main', mb: 1, fontSize: 28 }} />
                <Typography variant="body2" fontWeight="medium">
                  View Reports
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
