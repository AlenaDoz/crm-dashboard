import type { GridQuery } from '../types';

export function buildListQuery(query: GridQuery, searchFields: string[]): string {
  const params = new URLSearchParams();
  params.set('_page', String(query.page));
  params.set('_per_page', String(query.perPage));

  if (query.sortField) {
    const prefix = query.sortOrder === 'desc' ? '-' : '';
    params.set('_sort', `${prefix}${query.sortField}`);
  }

  if (query.search?.trim()) {
    const term = query.search.trim();
    const conditions = searchFields.map((field) => ({ [field]: { $regex: term, $options: 'i' } }));
    params.set('_where', JSON.stringify({ $or: conditions }));
  }

  return params.toString();
}

export function parsePaginatedHeaders(
  headers: Headers,
  fallbackLength: number,
  page: number,
  perPage: number,
): number {
  const totalHeader = headers.get('X-Total-Count');
  if (totalHeader) return Number(totalHeader);

  const link = headers.get('Link');
  if (link) {
    const match = link.match(/total=(\d+)/i);
    if (match) return Number(match[1]);
  }

  return fallbackLength < perPage ? (page - 1) * perPage + fallbackLength : page * perPage + 1;
}
