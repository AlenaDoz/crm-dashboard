import { Alert } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { RoleGuard } from '../components/auth/RoleGuard';
import { CrmDataGrid } from '../components/common/CrmDataGrid';
import { PageHeader } from '../components/common/PageHeader';
import { loadClients, setClientsQuery } from '../features/clients/clientsSlice';
import type { Client } from '../types';
import { can } from '../utils/permissions';

const columns: GridColDef<Client>[] = [
  { field: 'name', headerName: 'Имя', flex: 1, minWidth: 140 },
  { field: 'company', headerName: 'Компания', flex: 1, minWidth: 120 },
  { field: 'email', headerName: 'Email', flex: 1, minWidth: 180 },
  { field: 'phone', headerName: 'Телефон', width: 140 },
  { field: 'status', headerName: 'Статус', width: 110 },
  { field: 'manager', headerName: 'Менеджер', width: 150 },
  {
    field: 'revenue',
    headerName: 'Выручка',
    width: 120,
    valueFormatter: (value: number) =>
      new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(
        value ?? 0,
      ),
  },
  { field: 'createdAt', headerName: 'Создан', width: 110 },
];

export function ClientsPage() {
  const dispatch = useAppDispatch();
  const { items, total, query, loading, error } = useAppSelector((s) => s.clients);
  const role = useAppSelector((s) => s.auth.user?.role);
  const readOnly = !can(role, 'clients', 'edit');

  useEffect(() => {
    dispatch(loadClients(query));
  }, [dispatch, query]);

  return (
    <RoleGuard resource="clients" action="view">
      <PageHeader
        title="Клиенты"
        subtitle={`${total.toLocaleString('ru-RU')} записей · серверная пагинация, сортировка и виртуализация строк`}
        subtitleMobile={`${total.toLocaleString('ru-RU')} записей`}
      />
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <CrmDataGrid
        rows={items}
        columns={columns}
        rowCount={total}
        loading={loading}
        page={query.page}
        pageSize={query.perPage}
        readOnly={readOnly}
        searchPlaceholder="Поиск по имени, компании, менеджеру…"
        mobileFields={['name', 'company', 'status', 'phone']}
        onQueryChange={(patch) => dispatch(setClientsQuery(patch))}
      />
    </RoleGuard>
  );
}
