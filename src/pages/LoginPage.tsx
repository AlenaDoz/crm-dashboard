import {
  Alert,
  alpha,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { clearError, login } from '../features/auth/authSlice';

const demoAccounts = [
  { email: 'admin@crm.local', password: 'admin', label: 'Администратор' },
  { email: 'manager@crm.local', password: 'manager', label: 'Менеджер' },
  { email: 'viewer@crm.local', password: 'viewer', label: 'Наблюдатель' },
];

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useAppSelector((s) => s.auth);
  const [email, setEmail] = useState('manager@crm.local');
  const [password, setPassword] = useState('manager');

  useEffect(() => {
    if (user) navigate('/', { replace: true });
  }, [user, navigate]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
        bgcolor: '#0c0e14',
      }}
    >
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'flex-end',
          p: 6,
          position: 'relative',
          overflow: 'hidden',
          background: `
            radial-gradient(ellipse 90% 70% at 20% 20%, rgba(91,108,255,0.45), transparent),
            radial-gradient(ellipse 60% 50% at 80% 80%, rgba(18,184,134,0.25), transparent),
            linear-gradient(160deg, #0c0e14 0%, #15182a 50%, #101218 100%)
          `,
        }}
      >
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: { md: '2.75rem', lg: '3.25rem' },
            letterSpacing: '-0.05em',
            lineHeight: 1.02,
            color: '#fff',
            maxWidth: 420,
            position: 'relative',
            zIndex: 1,
          }}
        >
          Управляйте продажами в одном месте
        </Typography>
        <Typography sx={{ color: alpha('#fff', 0.55), mt: 2, maxWidth: 380, fontSize: '1.05rem', zIndex: 1 }}>
          Клиенты, сделки и задачи — с ролями доступа и быстрыми таблицами.
        </Typography>
        <Typography
          variant="overline"
          sx={{ color: alpha('#fff', 0.35), mt: 6, zIndex: 1 }}
        >
          CRM · 2026
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          placeItems: 'center',
          p: { xs: 2, sm: 4 },
          bgcolor: { xs: '#0c0e14', md: 'background.default' },
          backgroundImage: {
            xs: `radial-gradient(ellipse 80% 60% at 50% 0%, ${alpha('#5b6cff', 0.2)}, transparent)`,
            md: 'none',
          },
        }}
      >
        <Card
          sx={{
            width: '100%',
            maxWidth: 420,
            borderRadius: 4,
            boxShadow: { md: '0 24px 80px rgba(12,14,20,0.12)' },
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '14px',
                mb: 2,
                background: 'linear-gradient(135deg, #5b6cff, #845ef7)',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 800,
                color: '#fff',
              }}
            >
              C
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: '-0.04em' }}>
              Вход в CRM
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3, mt: 0.5 }}>
              Панель отдела продаж
            </Typography>

            <Box component="form" onSubmit={submit}>
              <Stack spacing={2}>
                <TextField
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  fullWidth
                  autoComplete="email"
                  slotProps={{
                    htmlInput: { inputMode: 'email', autoCapitalize: 'none' },
                  }}
                />
                <TextField
                  label="Пароль"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  fullWidth
                  autoComplete="current-password"
                />
                {error && (
                  <Alert severity="error" onClose={() => dispatch(clearError())}>
                    {error}
                  </Alert>
                )}
                <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
                  {loading ? 'Вход…' : 'Войти'}
                </Button>
              </Stack>
            </Box>

            <Typography variant="caption" color="text.secondary" sx={{ mt: 3, display: 'block' }}>
              Демо-аккаунты
            </Typography>
            <Stack spacing={1} sx={{ mt: 1.5 }}>
              {demoAccounts.map((acc) => (
                <Button
                  key={acc.email}
                  size="small"
                  variant="outlined"
                  fullWidth
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword(acc.password);
                  }}
                >
                  {acc.label}
                </Button>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
