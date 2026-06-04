import Search from '@mui/icons-material/Search';
import { alpha, InputAdornment, Paper, TextField } from '@mui/material';
import {
  DataGrid,
  type GridColDef,
  type GridPaginationModel,
} from '@mui/x-data-grid';
import { useMemo, useState } from 'react';

type CrmDataGridProps<T extends { id: number }> = {
  rows: T[];
  columns: GridColDef<T>[];
  rowCount: number;
  loading?: boolean;
  page: number;
  pageSize: number;
  onQueryChange: (patch: {
    page?: number;
    perPage?: number;
    sortField?: string;
    sortOrder?: 'asc' | 'desc';
    search?: string;
  }) => void;
  searchPlaceholder?: string;
  readOnly?: boolean;
};

export function CrmDataGrid<T extends { id: number }>({
  rows,
  columns,
  rowCount,
  loading,
  page,
  pageSize,
  onQueryChange,
  searchPlaceholder = 'Поиск…',
  readOnly,
}: CrmDataGridProps<T>) {
  const [search, setSearch] = useState('');

  const paginationModel = useMemo<GridPaginationModel>(
    () => ({ page: page - 1, pageSize }),
    [page, pageSize],
  );

  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        p: 2,
        borderRadius: 3,
        border: (t) => `1px solid ${alpha(t.palette.text.primary, 0.06)}`,
        boxShadow: '0 0 0 1px rgba(12,14,20,0.04), 0 8px 32px rgba(12,14,20,0.05)',
      }}
    >
      <TextField
        size="small"
        placeholder={searchPlaceholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            onQueryChange({ page: 1, search });
          }
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" color="action" />
              </InputAdornment>
            ),
          },
        }}
        sx={{ maxWidth: 400 }}
      />
      <DataGrid
        rows={rows}
        columns={columns}
        rowCount={rowCount}
        loading={loading}
        paginationMode="server"
        sortingMode="server"
        paginationModel={paginationModel}
        onPaginationModelChange={(model) => {
          onQueryChange({ page: model.page + 1, perPage: model.pageSize });
        }}
        sortModel={[]}
        onSortModelChange={(model) => {
          const first = model[0];
          if (!first) return;
          onQueryChange({
            sortField: first.field,
            sortOrder: first.sort === 'desc' ? 'desc' : 'asc',
            page: 1,
          });
        }}
        pageSizeOptions={[10, 25, 50, 100]}
        disableRowSelectionOnClick
        isCellEditable={() => !readOnly}
        sx={{
          flex: 1,
          minHeight: 480,
          border: 'none',
          bgcolor: 'transparent',
          borderRadius: 2,
          '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 700,
            fontSize: '0.72rem',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          },
          '& .MuiDataGrid-columnHeaders': {
            bgcolor: (t) => alpha(t.palette.text.primary, 0.02),
            borderBottom: (t) => `1px solid ${alpha(t.palette.text.primary, 0.06)}`,
          },
          '& .MuiDataGrid-cell': {
            borderColor: (t) => alpha(t.palette.text.primary, 0.05),
          },
          '& .MuiDataGrid-row:hover': {
            bgcolor: (t) => alpha(t.palette.primary.main, 0.04),
          },
        }}
      />
    </Paper>
  );
}
