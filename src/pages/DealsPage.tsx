import { Alert } from '@mui/material';
import type { GridColDef } from '@mui/x-data-grid';
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { RoleGuard } from '../components/auth/RoleGuard';
import { CrmDataGrid } from '../components/common/CrmDataGrid';
import { PageHeader } from '../components/common/PageHeader';
import { loadDeals, setDealsQuery } from '../features/deals/dealsSlice';
import type { Deal } from '../types';
import { can } from '../utils/permissions';

const stageLabels: Record<string, string> = {
  lead: 'Лид',
  negotiation: 'Переговоры',
  proposal: 'Предложение',
  won: 'Выиграна',
  lost: 'Проиграна',
};

const columns: GridColDef<Deal>[] = [
  { field: 'title', headerName: 'Название', flex: 1, minWidth: 160 },
  { field: 'clientId', headerName: 'Клиент ID', width: 100 },
  {
    field: 'amount',
    headerName: 'Сумма',
    width: 130,
    valueFormatter: (value: number) =>
      new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(
        value ?? 0,
      ),
  },
  {
    field: 'stage',
    headerName: 'Этап',
    width: 130,
    valueFormatter: (value: string) => stageLabels[value] ?? value,
  },
  { field: 'manager', headerName: 'Менеджер', width: 150 },
  { field: 'closeDate', headerName: 'Дата закрытия', width: 120 },
];

export function DealsPage() {
  const dispatch = useAppDispatch();
  const { items, total, query, loading, error } = useAppSelector((s) => s.deals);
  const role = useAppSelector((s) => s.auth.user?.role);
  const readOnly = !can(role, 'deals', 'edit');

  useEffect(() => {
    dispatch(loadDeals(query));
  }, [dispatch, query]);

  return (
    <RoleGuard resource="deals" action="view">
      <PageHeader title="Сделки" subtitle="Воронка продаж и суммы сделок" />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <CrmDataGrid
        rows={items}
        columns={columns}
        rowCount={total}
        loading={loading}
        page={query.page}
        pageSize={query.perPage}
        readOnly={readOnly}
        searchPlaceholder="Поиск по названию, этапу…"
        mobileFields={['title', 'amount', 'stage']}
        onQueryChange={(patch) => dispatch(setDealsQuery(patch))}
      />
    </RoleGuard>
  );
}
