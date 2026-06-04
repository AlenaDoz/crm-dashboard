import type { PermissionAction, Resource, Role } from '../types';

const matrix: Record<Resource, Partial<Record<PermissionAction, Role[]>>> = {
  dashboard: { view: ['admin', 'manager', 'viewer'] },
  clients: {
    view: ['admin', 'manager', 'viewer'],
    create: ['admin', 'manager'],
    edit: ['admin', 'manager'],
    delete: ['admin'],
  },
  deals: {
    view: ['admin', 'manager', 'viewer'],
    create: ['admin', 'manager'],
    edit: ['admin', 'manager'],
    delete: ['admin'],
  },
  tasks: {
    view: ['admin', 'manager', 'viewer'],
    create: ['admin', 'manager', 'viewer'],
    edit: ['admin', 'manager'],
    delete: ['admin', 'manager'],
  },
};

export function can(role: Role | undefined, resource: Resource, action: PermissionAction): boolean {
  if (!role) return false;
  const allowed = matrix[resource]?.[action];
  return allowed?.includes(role) ?? false;
}
