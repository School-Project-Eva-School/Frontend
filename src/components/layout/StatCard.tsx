import { Box, Card, CardContent, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  iconColor?: string;
  trend?: string;
  trendPositive?: boolean;
  sx?: SxProps<Theme>;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconColor = '#D4AF37',
  trend,
  trendPositive = true,
  sx,
}: StatCardProps) {
  return (
    <Card sx={{ height: '100%', ...sx }}>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
            <Typography variant="h5" fontWeight="bold" sx={{ mt: 0.5 }} color="text.primary">
              {value}
            </Typography>
            {(subtitle || trend) && (
              <Typography
                variant="body2"
                sx={{
                  mt: 0.5,
                  color: trend ? (trendPositive ? 'success.main' : 'text.secondary') : 'text.secondary',
                }}
              >
                {trend ?? subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              bgcolor: iconColor,
              color: '#0a0a0a',
              p: 1.25,
              borderRadius: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
