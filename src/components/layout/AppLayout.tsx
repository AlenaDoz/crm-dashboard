import AccountCircle from '@mui/icons-material/AccountCircle';
import Logout from '@mui/icons-material/Logout';
import {
  alpha,
  AppBar,
  Avatar,
  Box,
  Chip,
  Drawer,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { logout } from '../../features/auth/authSlice';
import { MobileBottomNav } from './MobileBottomNav';
import { drawerPaperStyles, drawerWidth, SidebarNav } from './SidebarNav';

const roleLabels = { admin: 'Администратор', manager: 'Менеджер', viewer: 'Наблюдатель' };

const pageTitles: Record<string, string> = {
  '/': 'Дашборд',
  '/clients': 'Клиенты',
  '/deals': 'Сделки',
  '/tasks': 'Задачи',
};

const BOTTOM_NAV_HEIGHT = 64;

export function AppLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const { pathname } = useLocation();

  const pageTitle = pageTitles[pathname] ?? 'CRM Sales';

  return (
    <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
      {!isMobile && (
        <Box component="nav" sx={{ width: drawerWidth, flexShrink: 0 }}>
          <Drawer
            variant="permanent"
            sx={{
              '& .MuiDrawer-paper': drawerPaperStyles,
            }}
            open
          >
            <SidebarNav />
          </Drawer>
        </Box>
      )}

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%' }}>
        <AppBar position="sticky" color="transparent" elevation={0}>
          <Toolbar
            sx={{
              justifyContent: 'space-between',
              minHeight: { xs: 56, sm: 64 },
              px: { xs: 2, sm: 2 },
              gap: 1,
            }}
          >
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                }}
              >
                {pageTitle}
              </Typography>
              {!isMobile && (
                <Typography variant="caption" color="text.secondary">
                  Панель отдела продаж
                </Typography>
              )}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 }, flexShrink: 0 }}>
              {isMobile && user && (
                <Chip
                  size="small"
                  label={roleLabels[user.role]}
                  sx={{
                    height: 28,
                    fontSize: 11,
                    bgcolor: alpha('#5b6cff', 0.1),
                    color: 'primary.dark',
                    maxWidth: 110,
                    '& .MuiChip-label': { px: 1 },
                  }}
                />
              )}
              <Avatar
                sx={{
                  width: { xs: 36, sm: 40 },
                  height: { xs: 36, sm: 40 },
                  bgcolor: alpha('#5b6cff', 0.12),
                  color: 'primary.main',
                }}
              >
                <AccountCircle />
              </Avatar>
              {!isMobile && (
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      lineHeight: 1.2,
                      maxWidth: 140,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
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
              )}
              <Tooltip title="Выйти">
                <IconButton
                  onClick={() => dispatch(logout())}
                  aria-label="Выйти"
                  sx={{
                    minWidth: 44,
                    minHeight: 44,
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

        <Box
          component="main"
          sx={{
            flex: 1,
            px: { xs: 2, sm: 2, md: 3.5 },
            pt: { xs: 1, sm: 1 },
            pb: {
              xs: `calc(${BOTTOM_NAV_HEIGHT}px + env(safe-area-inset-bottom, 0px) + 16px)`,
              md: 4,
            },
            overflow: 'auto',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <Outlet />
        </Box>

        {isMobile && <MobileBottomNav />}
      </Box>
    </Box>
  );
}
