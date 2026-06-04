export type Role = 'admin' | 'manager' | 'viewer';

export type User = {
  id: number;
  email: string;
  password?: string;
  name: string;
  role: Role;
};

export type ClientStatus = 'active' | 'inactive' | 'lead';

export type Client = {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: ClientStatus;
  manager: string;
  revenue: number;
  createdAt: string;
};

export type DealStage = 'lead' | 'negotiation' | 'proposal' | 'won' | 'lost';

export type Deal = {
  id: number;
  title: string;
  clientId: number;
  amount: number;
  stage: DealStage;
  manager: string;
  closeDate: string;
};

export type TaskStatus = 'todo' | 'in_progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export type Task = {
  id: number;
  title: string;
  assignee: string;
  clientId: number;
  dueDate: string;
  status: TaskStatus;
  priority: TaskPriority;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  perPage: number;
};

export type GridQuery = {
  page: number;
  perPage: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
};

export type PermissionAction = 'view' | 'create' | 'edit' | 'delete';

export type Resource = 'clients' | 'deals' | 'tasks' | 'dashboard';
