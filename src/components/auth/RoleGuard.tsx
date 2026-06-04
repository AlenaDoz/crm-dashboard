import { Alert, Box } from '@mui/material';
import type { ReactNode } from 'react';
import { useAppSelector } from '../../app/hooks';
import type { PermissionAction, Resource } from '../../types';
import { can } from '../../utils/permissions';

type RoleGuardProps = {
  resource: Resource;
  action: PermissionAction;
  children: ReactNode;
  fallback?: ReactNode;
};

export function RoleGuard({ resource, action, children, fallback }: RoleGuardProps) {
  const role = useAppSelector((s) => s.auth.user?.role);

  if (!can(role, resource, action)) {
    return (
      fallback ?? (
        <Box sx={{ p: 2 }}>
          <Alert severity="warning">Недостаточно прав для этого действия.</Alert>
        </Box>
      )
    );
  }

  return <>{children}</>;
}
