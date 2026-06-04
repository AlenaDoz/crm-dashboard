import Assignment from '@mui/icons-material/Assignment';
import Dashboard from '@mui/icons-material/Dashboard';
import Handshake from '@mui/icons-material/Handshake';
import People from '@mui/icons-material/People';
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import { can } from '../../utils/permissions';

const navItems = [
  { value: '/', label: 'Дашборд', icon: <Dashboard />, resource: 'dashboard' as const },
  { value: '/clients', label: 'Клиенты', icon: <People />, resource: 'clients' as const },
  { value: '/deals', label: 'Сделки', icon: <Handshake />, resource: 'deals' as const },
  { value: '/tasks', label: 'Задачи', icon: <Assignment />, resource: 'tasks' as const },
];

export function MobileBottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const user = useAppSelector((s) => s.auth.user);

  const visible = navItems.filter((item) => can(user?.role, item.resource, 'view'));
  const current = visible.some((i) => i.value === pathname)
    ? pathname
    : visible[0]?.value ?? '/';

  return (
    <Paper
      component="nav"
      elevation={8}
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: (t) => t.zIndex.appBar,
        display: { xs: 'block', md: 'none' },
        borderTop: (t) => `1px solid ${t.palette.divider}`,
        pb: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      <BottomNavigation
        value={current}
        onChange={(_, value) => navigate(value)}
        showLabels
        sx={{
          height: 64,
          '& .MuiBottomNavigationAction-root': {
            minWidth: 56,
            py: 1,
          },
          '& .MuiBottomNavigationAction-label': {
            fontSize: '0.65rem',
            fontWeight: 600,
            '&.Mui-selected': { fontSize: '0.65rem' },
          },
        }}
      >
        {visible.map((item) => (
          <BottomNavigationAction
            key={item.value}
            value={item.value}
            label={item.label}
            icon={item.icon}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
