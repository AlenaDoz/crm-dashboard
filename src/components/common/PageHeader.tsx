import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  subtitleMobile?: string;
  action?: ReactNode;
};

export function PageHeader({ title, subtitle, subtitleMobile, action }: PageHeaderProps) {
  const mobileSub = subtitleMobile ?? subtitle;

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 2,
        mb: { xs: 2, md: 3 },
        flexWrap: 'wrap',
      }}
    >
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            lineHeight: 1.15,
            fontSize: { xs: '1.35rem', sm: '1.75rem', md: '2rem' },
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              mt: 0.75,
              maxWidth: 560,
              display: { xs: 'none', sm: 'block' },
              fontSize: { sm: '0.95rem', md: '1rem' },
            }}
          >
            {subtitle}
          </Typography>
        )}
        {mobileSub && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 0.5,
              display: { xs: 'block', sm: subtitle ? 'none' : 'block' },
            }}
          >
            {mobileSub}
          </Typography>
        )}
      </Box>
      {action}
    </Box>
  );
}
