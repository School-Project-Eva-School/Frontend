import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  Download as DownloadIcon,
  Description as FileTextIcon,
  TrendingUp as TrendingUpIcon,
  People as UsersIcon,
  Payments as DollarIcon,
  CalendarMonth as CalendarIcon,
} from '@mui/icons-material';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { PageHeader, StatCard } from '@/components/layout';
import { toast } from 'sonner';

const attendanceReportData = [
  { month: 'Jan', present: 92, absent: 5, late: 3 },
  { month: 'Feb', present: 94, absent: 4, late: 2 },
  { month: 'Mar', present: 91, absent: 6, late: 3 },
  { month: 'Apr', present: 93, absent: 5, late: 2 },
  { month: 'May', present: 95, absent: 3, late: 2 },
  { month: 'Jun', present: 94, absent: 4, late: 2 },
];

const payrollReportData = [
  { month: 'Jan', amount: 245000 },
  { month: 'Feb', amount: 248000 },
  { month: 'Mar', amount: 251000 },
  { month: 'Apr', amount: 253000 },
  { month: 'May', amount: 255000 },
  { month: 'Jun', amount: 258000 },
];

const departmentData = [
  { name: 'IT', employees: 25 },
  { name: 'HR', employees: 15 },
  { name: 'Finance', employees: 20 },
  { name: 'Administration', employees: 30 },
  { name: 'Maintenance', employees: 18 },
  { name: 'Others', employees: 12 },
];

const expenseData = [
  { name: 'Payroll', value: 45 },
  { name: 'Inventory', value: 20 },
  { name: 'Utilities', value: 15 },
  { name: 'Maintenance', value: 10 },
  { name: 'Others', value: 10 },
];

const COLORS = ['#D4AF37', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const reportTemplates = [
  { title: 'Attendance Report', description: 'Employee attendance summary', icon: CalendarIcon, color: '#3B82F6' },
  { title: 'Payroll Report', description: 'Salary and deductions summary', icon: DollarIcon, color: '#22C55E' },
  { title: 'HR Report', description: 'Employee and leave statistics', icon: UsersIcon, color: '#8B5CF6' },
  { title: 'Inventory Report', description: 'Stock levels and movements', icon: FileTextIcon, color: '#F59E0B' },
  { title: 'Financial Report', description: 'Revenue and expenses', icon: TrendingUpIcon, color: '#D4AF37' },
  { title: 'Custom Report', description: 'Build your own report', icon: FileTextIcon, color: '#6B7280' },
];

const recentReports = [
  { name: 'Monthly Payroll Report - January 2026', date: '2026-02-01', type: 'Payroll', size: '2.4 MB' },
  { name: 'Attendance Summary - January 2026', date: '2026-02-01', type: 'Attendance', size: '1.8 MB' },
  { name: 'Inventory Stock Report', date: '2026-01-28', type: 'Inventory', size: '3.2 MB' },
];

export function ReportsPage() {
  const [period, setPeriod] = useState('monthly');
  const theme = useTheme();
  const isSm = useMediaQuery(theme.breakpoints.up('sm'));

  const handleExport = (reportType: string) => {
    toast.success(`${reportType} report exported successfully`);
  };

  const tooltipStyle = {
    backgroundColor: 'rgba(18,18,18,0.95)',
    border: '1px solid rgba(212,175,55,0.3)',
    borderRadius: 8,
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Generate and view detailed reports"
        actions={
          <>
            <FormControl size="small" sx={{ minWidth: 140 }}>
              <InputLabel>Period</InputLabel>
              <Select value={period} label="Period" onChange={(e) => setPeriod(e.target.value)}>
                <MenuItem value="daily">Daily</MenuItem>
                <MenuItem value="weekly">Weekly</MenuItem>
                <MenuItem value="monthly">Monthly</MenuItem>
                <MenuItem value="yearly">Yearly</MenuItem>
              </Select>
            </FormControl>
            <Button variant="outlined" startIcon={<DownloadIcon />} onClick={() => handleExport('All')} sx={{ borderColor: 'primary.main', color: 'primary.main' }}>
              Export All
            </Button>
          </>
        }
      />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Total Employees" value="156" trend="+5% this month" trendPositive icon={<UsersIcon sx={{ fontSize: 28 }} />} iconColor="#3B82F6" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Avg Attendance" value="94%" subtitle="Last 6 months" icon={<TrendingUpIcon sx={{ fontSize: 28 }} />} iconColor="#22C55E" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Total Payroll" value="$1.5M" subtitle="Last 6 months" icon={<DollarIcon sx={{ fontSize: 28 }} />} iconColor="#8B5CF6" />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard title="Reports Generated" value="48" subtitle="This month" icon={<FileTextIcon sx={{ fontSize: 28 }} />} iconColor="#D4AF37" />
        </Grid>
      </Grid>

      <Card>
        <CardHeader title={<Typography variant="h6" fontWeight="600" color="text.primary">Report Templates</Typography>} />
        <CardContent sx={{ pt: 0 }}>
          <Grid container spacing={2}>
            {reportTemplates.map((template, index) => {
              const Icon = template.icon;
              return (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Box
                    sx={{
                      p: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 1,
                      height: '100%',
                      '&:hover': { borderColor: 'primary.main', bgcolor: 'rgba(212,175,55,0.04)' },
                      cursor: 'pointer',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <Box sx={{ p: 1, borderRadius: 1, bgcolor: template.color, color: '#0a0a0a' }}>
                        <Icon sx={{ fontSize: 22 }} />
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography fontWeight="600">{template.title}</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{template.description}</Typography>
                        <Button size="small" variant="outlined" sx={{ mt: 1.5 }} onClick={() => handleExport(template.title)} startIcon={<DownloadIcon />}>
                          Generate
                        </Button>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        <Grid item xs={12} lg={6}>
          <Card>
            <CardHeader
              action={<Button size="small" onClick={() => handleExport('Attendance Trends')} sx={{ color: 'primary.light' }}><DownloadIcon /></Button>}
              title={<Typography variant="h6" fontWeight="600" color="text.primary">Attendance Trends</Typography>}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={attendanceReportData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,175,55,0.2)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                  <YAxis stroke="rgba(255,255,255,0.7)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend />
                  <Bar dataKey="present" fill="#10b981" name="Present %" />
                  <Bar dataKey="absent" fill="#ef4444" name="Absent %" />
                  <Bar dataKey="late" fill="#f59e0b" name="Late %" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Card>
            <CardHeader
              action={<Button size="small" onClick={() => handleExport('Payroll Trends')} sx={{ color: 'primary.light' }}><DownloadIcon /></Button>}
              title={<Typography variant="h6" fontWeight="600" color="text.primary">Payroll Trends</Typography>}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={payrollReportData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,175,55,0.2)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.7)" />
                  <YAxis stroke="rgba(255,255,255,0.7)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend />
                  <Line type="monotone" dataKey="amount" stroke="#D4AF37" strokeWidth={2} name="Payroll ($)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Card>
            <CardHeader
              action={<Button size="small" onClick={() => handleExport('Department Distribution')} sx={{ color: 'primary.light' }}><DownloadIcon /></Button>}
              title={<Typography variant="h6" fontWeight="600" color="text.primary">Employees by Department</Typography>}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={departmentData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(212,175,55,0.2)" />
                  <XAxis type="number" stroke="rgba(255,255,255,0.7)" />
                  <YAxis dataKey="name" type="category" width={90} stroke="rgba(255,255,255,0.7)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="employees" fill="#6366f1" name="Employees" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Card>
            <CardHeader
              action={<Button size="small" onClick={() => handleExport('Expense Distribution')} sx={{ color: 'primary.light' }}><DownloadIcon /></Button>}
              title={<Typography variant="h6" fontWeight="600" color="text.primary">Expense Distribution</Typography>}
            />
            <CardContent sx={{ pt: 0 }}>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={expenseData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value" label={({ name, value }) => `${name}: ${value}%`}>
                    {expenseData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardHeader title={<Typography variant="h6" fontWeight="600" color="text.primary">Recent Reports</Typography>} />
        <CardContent sx={{ pt: 0 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {recentReports.map((report, i) => (
              <Box key={i} sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 1, p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'rgba(212,175,55,0.2)' }}>
                    <FileTextIcon sx={{ color: 'primary.main' }} />
                  </Box>
                  <Box>
                    <Typography fontWeight="500">{report.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{report.type} · {report.date} · {report.size}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button size="small" sx={{ color: 'primary.light' }}>View</Button>
                  <Button size="small" onClick={() => toast.success('Report downloaded')} sx={{ color: 'primary.light' }}><DownloadIcon /></Button>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
