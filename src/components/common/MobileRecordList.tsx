import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import type { GridColDef, GridValidRowModel } from '@mui/x-data-grid';

type MobileRecordListProps<T extends GridValidRowModel & { id: number }> = {
  rows: T[];
  columns: GridColDef<T>[];
  fields: string[];
  loading?: boolean;
  page: number;
  pageSize: number;
  rowCount: number;
  onPageChange: (page: number) => void;
};

function formatValue<T extends GridValidRowModel>(row: T, col: GridColDef<T>): string {
  const field = col.field as keyof T;
  const raw = row[field];
  if (raw == null) return '—';
  if (typeof col.valueFormatter === 'function') {
    try {
      return String(col.valueFormatter(raw as never, row, col, {} as never));
    } catch {
      return String(raw);
    }
  }
  return String(raw);
}

export function MobileRecordList<T extends GridValidRowModel & { id: number }>({
  rows,
  columns,
  fields,
  loading,
  page,
  pageSize,
  rowCount,
  onPageChange,
}: MobileRecordListProps<T>) {
  const colMap = new Map(columns.filter((c) => c.field).map((c) => [c.field!, c]));
  const ordered = fields.map((f) => colMap.get(f)).filter(Boolean) as GridColDef<T>[];
  const primary = ordered[0];
  const rest = ordered.slice(1);
  const totalPages = Math.max(1, Math.ceil(rowCount / pageSize));

  if (loading && rows.length === 0) {
    return (
      <Stack spacing={1.5}>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} variant="rounded" height={100} />
        ))}
      </Stack>
    );
  }

  return (
    <Stack spacing={1.5}>
      {rows.map((row) => (
        <Card key={row.id} variant="outlined" sx={{ borderRadius: 2 }}>
          <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
            {primary && (
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: rest.length ? 1 : 0, lineHeight: 1.3 }}>
                {formatValue(row, primary)}
              </Typography>
            )}
            <Stack spacing={0.75}>
              {rest.map((col) => (
                <Box
                  key={col.field}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    alignItems: 'baseline',
                  }}
                >
                  <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
                    {col.headerName}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500, textAlign: 'right' }}>
                    {formatValue(row, col)}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      ))}

      {rows.length === 0 && !loading && (
        <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
          Ничего не найдено
        </Typography>
      )}

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          pt: 1,
        }}
      >
        <Button
          size="small"
          variant="outlined"
          startIcon={<ChevronLeft />}
          disabled={page <= 1 || loading}
          onClick={() => onPageChange(page - 1)}
          sx={{ minHeight: 44, flex: 1 }}
        >
          Назад
        </Button>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', minWidth: 72 }}>
          {loading ? <CircularProgress size={18} /> : `${page} / ${totalPages}`}
        </Typography>
        <Button
          size="small"
          variant="outlined"
          endIcon={<ChevronRight />}
          disabled={page >= totalPages || loading}
          onClick={() => onPageChange(page + 1)}
          sx={{ minHeight: 44, flex: 1 }}
        >
          Далее
        </Button>
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', display: 'block' }}>
        Всего: {rowCount.toLocaleString('ru-RU')}
      </Typography>
    </Stack>
  );
}
