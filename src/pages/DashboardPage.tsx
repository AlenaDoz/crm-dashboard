import Handshake from '@mui/icons-material/Handshake';
import People from '@mui/icons-material/People';
import TaskAlt from '@mui/icons-material/TaskAlt';
import TrendingUp from '@mui/icons-material/TrendingUp';
import { alpha, Box, Card, CardContent, Grid, Skeleton } from '@mui/material';
import { useEffect, useState } from 'react';
import { statCardColors } from '../app/theme';
import { fetchDashboardStats } from '../api/resources';
import { RoleGuard } from '../components/auth/RoleGuard';
import { PageHeader } from '../components/common/PageHeader';

type Stats = { clients: number; deals: number; tasks: number; wonDeals: number };

const cards = [
  { key: 'clients' as const, title: 'Клиенты', icon: <People />, color: statCardColors.clients },
  { key: 'deals' as const, title: 'Сделки', icon: <Handshake />, color: statCardColors.deals },
  { key: 'tasks' as const, title: 'Задачи', icon: <TaskAlt />, color: statCardColors.tasks },
  { key: 'wonDeals' as const, title: 'Выиграно', icon: <TrendingUp />, color: statCardColors.wonDeals },
];

export function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats()
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  return (
    <RoleGuard resource="dashboard" action="view">
      <PageHeader
        title="Дашборд"
        subtitle="Сводка по клиентам, сделкам и задачам команды"
      />

      <Grid container spacing={2.5}>
        {cards.map((card) => (
          <Grid key={card.key} size={{ xs: 12, sm: 6, md: 3 }}>
            <Card
              sx={{
                overflow: 'hidden',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: `linear-gradient(90deg, ${card.color}, ${alpha(card.color, 0.3)})`,
                },
              }}
            >
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 2.5 }}>
                <StatIcon color={card.color}>{card.icon}</StatIcon>
                <Box>
                  <Box
                    component="span"
                    sx={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'text.secondary',
                    }}
                  >
                    {card.title}
                  </Box>
                  {loading ? (
                    <Skeleton width={72} height={40} sx={{ mt: 0.5 }} />
                  ) : (
                    <Box
                      component="span"
                      sx={{
                        display: 'block',
                        fontWeight: 800,
                        fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' },
                        letterSpacing: '-0.04em',
                        lineHeight: 1.1,
                        mt: 0.25,
                      }}
                    >
                      {stats?.[card.key]?.toLocaleString('ru-RU') ?? '—'}
                    </Box>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </RoleGuard>
  );
}

function StatIcon({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <Box
      sx={{
        width: 52,
        height: 52,
        borderRadius: '16px',
        display: 'grid',
        placeItems: 'center',
        background: `linear-gradient(135deg, ${alpha(color, 0.18)}, ${alpha(color, 0.06)})`,
        color,
        boxShadow: `0 8px 24px ${alpha(color, 0.2)}`,
        '& svg': { fontSize: 26 },
      }}
    >
      {children}
    </Box>
  );
}
