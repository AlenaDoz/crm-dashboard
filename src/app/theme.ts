import { alpha, createTheme } from '@mui/material/styles';

const font = 'var(--font-sans)';
const ink = '#0c0e14';
const slate = '#5c6370';
const canvas = '#f4f6fb';
const paper = '#ffffff';
const accent = '#5b6cff';
const accentDark = '#434fd4';
const mint = '#12b886';
const coral = '#f06595';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: accent,
      dark: accentDark,
      light: '#8b97ff',
      contrastText: '#ffffff',
    },
    secondary: {
      main: mint,
      contrastText: '#ffffff',
    },
    error: { main: '#fa5252' },
    warning: { main: '#fab005' },
    success: { main: '#40c057' },
    text: {
      primary: ink,
      secondary: slate,
    },
    background: {
      default: canvas,
      paper,
    },
    divider: alpha(ink, 0.08),
  },
  typography: {
    fontFamily: font,
    fontWeightLight: 300,
    fontWeightRegular: 450,
    fontWeightMedium: 550,
    fontWeightBold: 700,
    h1: { fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.05 },
    h2: { fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.08 },
    h3: { fontWeight: 750, letterSpacing: '-0.035em', lineHeight: 1.12 },
    h4: { fontWeight: 750, letterSpacing: '-0.03em', lineHeight: 1.15 },
    h5: { fontWeight: 700, letterSpacing: '-0.025em' },
    h6: { fontWeight: 700, letterSpacing: '-0.02em' },
    subtitle1: { fontWeight: 600, letterSpacing: '-0.015em' },
    subtitle2: { fontWeight: 600, letterSpacing: '-0.01em' },
    body1: { fontWeight: 450, letterSpacing: '-0.006em' },
    body2: { fontWeight: 450, letterSpacing: '-0.004em' },
    button: { fontWeight: 650, textTransform: 'none', letterSpacing: '-0.012em' },
    caption: { fontWeight: 500, letterSpacing: '0' },
    overline: { fontWeight: 700, letterSpacing: '0.1em' },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: font,
          backgroundImage: `radial-gradient(ellipse 80% 50% at 100% -10%, ${alpha(accent, 0.09)}, transparent),
            radial-gradient(ellipse 60% 40% at 0% 100%, ${alpha(mint, 0.06)}, transparent)`,
          backgroundAttachment: 'fixed',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          '@media (pointer: coarse)': { minWidth: 44, minHeight: 44 },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 20px',
          fontWeight: 650,
          '@media (pointer: coarse)': { minHeight: 44 },
        },
        contained: {
          '&.MuiButton-containedPrimary': {
            background: `linear-gradient(135deg, ${accent} 0%, ${accentDark} 100%)`,
            '&:hover': {
              background: `linear-gradient(135deg, ${accentDark} 0%, #363ec9 100%)`,
            },
          },
        },
        outlined: {
          borderColor: alpha(ink, 0.12),
          '&:hover': { borderColor: alpha(accent, 0.4), bgcolor: alpha(accent, 0.04) },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          border: `1px solid ${alpha(ink, 0.06)}`,
          boxShadow: '0 0 0 1px rgba(12,14,20,0.04), 0 8px 32px rgba(12,14,20,0.06)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: { borderRadius: 18 },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            bgcolor: paper,
            fontWeight: 450,
            '& fieldset': { borderColor: alpha(ink, 0.1) },
            '&:hover fieldset': { borderColor: alpha(accent, 0.35) },
            '&.Mui-focused fieldset': { borderColor: accent, borderWidth: 2 },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 650, borderRadius: 8 },
        filled: { bgcolor: alpha(accent, 0.1), color: accentDark },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          backdropFilter: 'blur(12px)',
          backgroundColor: alpha(paper, 0.72),
          borderBottom: `1px solid ${alpha(ink, 0.06)}`,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          border: 'none',
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          marginBottom: 4,
          fontWeight: 600,
        },
      },
    },
  },
});

export const sidebarTokens = {
  bg: '#101218',
  border: alpha('#ffffff', 0.06),
  text: alpha('#ffffff', 0.55),
  textActive: '#ffffff',
  accent,
  coral,
};

export const statCardColors = {
  clients: accent,
  deals: '#845ef7',
  tasks: mint,
  wonDeals: coral,
};
