import AccountCircle from '@mui/icons-material/AccountCircle';
import Assignment from '@mui/icons-material/Assignment';
import Dashboard from '@mui/icons-material/Dashboard';
import Handshake from '@mui/icons-material/Handshake';
import Logout from '@mui/icons-material/Logout';
import People from '@mui/icons-material/People';
import {
  alpha,
  AppBar,
  Avatar,
  Box,
  Chip,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { NavLink, Outlet } from 'react-router-dom';
import { sidebarTokens } from '../../app/theme';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { logout } from '../../features/auth/authSlice';
import { can } from '../../utils/permissions';

const drawerWidth = 272;

const navItems = [
  { to: '/', label: 'Дашборд', icon: <Dashboard fontSize="small" />, resource: 'dashboard' as const },
  { to: '/clients', label: 'Клиенты', icon: <People fontSize="small" />, resource: 'clients' as const },
  { to: '/deals', label: 'Сделки', icon: <Handshake fontSize="small" />, resource: 'deals' as const },
  { to: '/tasks', label: 'Задачи', icon: <Assignment fontSize="small" />, resource: 'tasks' as const },
];

const roleLabels = { admin: 'Администратор', manager: 'Менеджер', viewer: 'Наблюдатель' };

export function AppLayout() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            bgcolor: sidebarTokens.bg,
            color: sidebarTokens.text,
            borderRight: `1px solid ${sidebarTokens.border}`,
            backgroundImage: `linear-gradient(180deg, ${alpha('#fff', 0.03)} 0%, transparent 40%)`,
          },
        }}
      >
        <Toolbar sx={{ px: 2.5, py: 2, minHeight: 72 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${sidebarTokens.accent}, #845ef7)`,
              display: 'grid',
              placeItems: 'center',
              mr: 1.5,
              fontWeight: 800,
              fontSize: 14,
              color: '#fff',
            }}
          >
            C
          </Box>
          <Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: '1.05rem',
                letterSpacing: '-0.03em',
                color: sidebarTokens.textActive,
                lineHeight: 1.2,
              }}
            >
              CRM Sales
            </Typography>
            <Typography variant="caption" sx={{ color: sidebarTokens.text, fontSize: 11 }}>
              2026 · Отдел продаж
            </Typography>
          </Box>
        </Toolbar>

        <List sx={{ px: 1.5, pt: 1 }}>
          {navItems
            .filter((item) => can(user?.role, item.resource, 'view'))
            .map((item) => (
              <ListItemButton
                key={item.to}
                component={NavLink}
                to={item.to}
                end={item.to === '/'}
                sx={{
                  py: 1.25,
                  color: sidebarTokens.text,
                  '& .MuiListItemIcon-root': { color: 'inherit', minWidth: 38 },
                  '&:hover': {
                    bgcolor: alpha('#fff', 0.06),
                    color: sidebarTokens.textActive,
                  },
                  '&.active': {
                    color: sidebarTokens.textActive,
                    bgcolor: alpha(sidebarTokens.accent, 0.22),
                    boxShadow: `inset 0 0 0 1px ${alpha(sidebarTokens.accent, 0.35)}`,
                    '& .MuiListItemIcon-root': { color: '#a5b4ff' },
                  },
                }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{
                    primary: {
                      sx: { fontWeight: 600, fontSize: '0.9rem', letterSpacing: '-0.01em' },
                    },
                  }}
                />
              </ListItemButton>
            ))}
        </List>

        <Box sx={{ flex: 1 }} />

        <Box sx={{ p: 2, mx: 1.5, mb: 2, borderRadius: 3, bgcolor: alpha('#fff', 0.04) }}>
          <Typography variant="caption" sx={{ color: sidebarTokens.text, display: 'block', mb: 0.5 }}>
            В системе
          </Typography>
          <Typography sx={{ fontWeight: 650, color: sidebarTokens.textActive, fontSize: '0.85rem' }}>
            {user?.name}
          </Typography>
        </Box>
      </Drawer>

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <AppBar position="sticky" color="transparent" elevation={0}>
          <Toolbar sx={{ justifyContent: 'space-between', minHeight: 64 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
              Панель отдела продаж
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: alpha('#5b6cff', 0.12),
                  color: 'primary.main',
                }}
              >
                <AccountCircle />
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                  {user?.name}
                </Typography>
                <Chip
                  size="small"
                  label={user ? roleLabels[user.role] : ''}
                  sx={{
                    mt: 0.25,
                    height: 20,
                    fontSize: 10,
                    bgcolor: alpha('#5b6cff', 0.1),
                    color: 'primary.dark',
                  }}
                />
              </Box>
              <Tooltip title="Выйти">
                <IconButton
                  onClick={() => dispatch(logout())}
                  aria-label="logout"
                  sx={{
                    border: (t) => `1px solid ${alpha(t.palette.text.primary, 0.08)}`,
                    borderRadius: 2,
                  }}
                >
                  <Logout fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Toolbar>
        </AppBar>

        <Box component="main" sx={{ flex: 1, px: { xs: 2, md: 3.5 }, pb: 4, overflow: 'auto' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
