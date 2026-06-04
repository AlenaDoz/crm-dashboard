import { Alert } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { RoleGuard } from '../components/auth/RoleGuard';
import { CrmDataGrid } from '../components/common/CrmDataGrid';
import { PageHeader } from '../components/common/PageHeader';
import { loadTasks, setTasksQuery } from '../features/tasks/tasksSlice';
import type { Task } from '../types';
import { can } from '../utils/permissions';

const statusLabels: Record<string, string> = {
  todo: 'К выполнению',
  in_progress: 'В работе',
  done: 'Готово',
};

const columns: GridColDef<Task>[] = [
  { field: 'title', headerName: 'Задача', flex: 1, minWidth: 200 },
  { field: 'assignee', headerName: 'Исполнитель', width: 160 },
  { field: 'clientId', headerName: 'Клиент ID', width: 100 },
  { field: 'dueDate', headerName: 'Срок', width: 110 },
  {
    field: 'status',
    headerName: 'Статус',
    width: 130,
    valueFormatter: (value: string) => statusLabels[value] ?? value,
  },
  { field: 'priority', headerName: 'Приоритет', width: 100 },
];

export function TasksPage() {
  const dispatch = useAppDispatch();
  const { items, total, query, loading, error } = useAppSelector((s) => s.tasks);
  const role = useAppSelector((s) => s.auth.user?.role);
  const readOnly = !can(role, 'tasks', 'edit');

  useEffect(() => {
    dispatch(loadTasks(query));
  }, [dispatch, query]);

  return (
    <RoleGuard resource="tasks" action="view">
      <PageHeader title="Задачи" subtitle="Планирование и контроль активности отдела" />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <CrmDataGrid
        rows={items}
        columns={columns}
        rowCount={total}
        loading={loading}
        page={query.page}
        pageSize={query.perPage}
        readOnly={readOnly}
        searchPlaceholder="Поиск по задаче, исполнителю…"
        mobileFields={['title', 'status', 'dueDate', 'priority']}
        onQueryChange={(patch) => dispatch(setTasksQuery(patch))}
      />
    </RoleGuard>
  );
}
