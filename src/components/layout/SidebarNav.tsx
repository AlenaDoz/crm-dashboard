import Assignment from '@mui/icons-material/Assignment';
import Dashboard from '@mui/icons-material/Dashboard';
import Handshake from '@mui/icons-material/Handshake';
import People from '@mui/icons-material/People';
import { alpha, Box, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { sidebarTokens } from '../../app/theme';
import { useAppSelector } from '../../app/hooks';
import { can } from '../../utils/permissions';

const navItems = [
  { to: '/', label: 'Дашборд', icon: <Dashboard fontSize="small" />, resource: 'dashboard' as const },
  { to: '/clients', label: 'Клиенты', icon: <People fontSize="small" />, resource: 'clients' as const },
  { to: '/deals', label: 'Сделки', icon: <Handshake fontSize="small" />, resource: 'deals' as const },
  { to: '/tasks', label: 'Задачи', icon: <Assignment fontSize="small" />, resource: 'tasks' as const },
];

const drawerPaperSx = {
  width: 272,
  boxSizing: 'border-box',
  bgcolor: sidebarTokens.bg,
  color: sidebarTokens.text,
  borderRight: `1px solid ${sidebarTokens.border}`,
  backgroundImage: `linear-gradient(180deg, ${alpha('#fff', 0.03)} 0%, transparent 40%)`,
  display: 'flex',
  flexDirection: 'column',
};

export const drawerWidth = 272;
export const drawerPaperStyles = drawerPaperSx;

type SidebarNavProps = {
  onNavigate?: () => void;
};

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const user = useAppSelector((s) => s.auth.user);

  return (
    <Box sx={{ ...drawerPaperSx, width: '100%', height: '100%', borderRight: 'none' }}>
      <Toolbar sx={{ px: 2.5, py: 2, minHeight: { xs: 64, md: 72 } }}>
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
            flexShrink: 0,
          }}
        >
          C
        </Box>
        <Box sx={{ minWidth: 0 }}>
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

      <List sx={{ px: 1.5, pt: 1, flex: 1 }}>
        {navItems
          .filter((item) => can(user?.role, item.resource, 'view'))
          .map((item) => (
            <ListItemButton
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.to === '/'}
              onClick={onNavigate}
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

      <Box sx={{ p: 2, mx: 1.5, mb: 2, borderRadius: 3, bgcolor: alpha('#fff', 0.04) }}>
        <Typography variant="caption" sx={{ color: sidebarTokens.text, display: 'block', mb: 0.5 }}>
          В системе
        </Typography>
        <Typography
          sx={{
            fontWeight: 650,
            color: sidebarTokens.textActive,
            fontSize: '0.85rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {user?.name}
        </Typography>
      </Box>
    </Box>
  );
}
