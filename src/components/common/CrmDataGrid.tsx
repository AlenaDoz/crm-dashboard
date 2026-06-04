import Search from '@mui/icons-material/Search';
import {
  alpha,
  Box,
  Button,
  InputAdornment,
  Paper,
  TextField,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  DataGrid,
  type GridColDef,
  type GridColumnVisibilityModel,
  type GridPaginationModel,
} from '@mui/x-data-grid';
import { useMemo, useState } from 'react';
import { MobileRecordList } from './MobileRecordList';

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
  mobileFields?: string[];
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
  mobileFields,
}: CrmDataGridProps<T>) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isNarrow = useMediaQuery(theme.breakpoints.down('sm'));
  const [search, setSearch] = useState('');

  const applySearch = () => onQueryChange({ page: 1, search });

  const paginationModel = useMemo<GridPaginationModel>(
    () => ({ page: page - 1, pageSize }),
    [page, pageSize],
  );

  const columnVisibilityModel = useMemo<GridColumnVisibilityModel | undefined>(() => {
    if (!isNarrow || !mobileFields?.length || isMobile) return undefined;
    const visible = new Set(mobileFields);
    return columns.reduce<GridColumnVisibilityModel>((acc, col) => {
      if (col.field) acc[col.field] = visible.has(col.field);
      return acc;
    }, {});
  }, [isNarrow, isMobile, mobileFields, columns]);

  const listFields = mobileFields ?? columns.map((c) => c.field).filter(Boolean) as string[];
  const pageSizeOptions = isMobile ? [10, 25, 50] : [10, 25, 50, 100];

  const searchBar = (
    <Box sx={{ display: 'flex', gap: 1, width: '100%' }}>
      <TextField
        size="small"
        placeholder={searchPlaceholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') applySearch();
        }}
        fullWidth
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" color="action" />
              </InputAdornment>
            ),
          },
        }}
        sx={{ flex: 1 }}
      />
      <Button
        variant="contained"
        onClick={applySearch}
        sx={{ minHeight: 44, minWidth: { xs: 72, sm: 88 }, flexShrink: 0, px: 2 }}
      >
        Найти
      </Button>
    </Box>
  );

  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: 1.5, sm: 2 },
        p: { xs: 1.5, sm: 2 },
        borderRadius: { xs: 2, sm: 3 },
        border: (t) => `1px solid ${alpha(t.palette.text.primary, 0.06)}`,
        boxShadow: '0 0 0 1px rgba(12,14,20,0.04), 0 8px 32px rgba(12,14,20,0.05)',
        width: '100%',
        overflow: 'hidden',
      }}
    >
      {searchBar}

      {isMobile ? (
        <MobileRecordList
          rows={rows}
          columns={columns}
          fields={listFields}
          loading={loading}
          page={page}
          pageSize={pageSize}
          rowCount={rowCount}
          onPageChange={(p) => onQueryChange({ page: p })}
        />
      ) : (
        <Box
          sx={{
            width: '100%',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <DataGrid
            rows={rows}
            columns={columns}
            rowCount={rowCount}
            loading={loading}
            columnVisibilityModel={columnVisibilityModel}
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
            pageSizeOptions={pageSizeOptions}
            disableRowSelectionOnClick
            isCellEditable={() => !readOnly}
            rowHeight={isNarrow ? 52 : 46}
            sx={{
              width: '100%',
              minWidth: isNarrow ? 400 : 560,
              minHeight: { sm: 420, md: 480 },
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
              '& .MuiDataGrid-footerContainer': {
                flexWrap: 'wrap',
                justifyContent: { sm: 'flex-end' },
              },
            }}
          />
        </Box>
      )}
    </Paper>
  );
}
