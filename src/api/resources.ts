import type { Client, Deal, GridQuery, PaginatedResponse, Task } from '../types';
import { apiUrl } from './base';
import { buildListQuery } from './query';

type JsonServerPage<T> = {
  data: T[];
  items: number;
  pages: number;
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
};

function isPaginated<T>(body: unknown): body is JsonServerPage<T> {
  return (
    typeof body === 'object' &&
    body !== null &&
    'data' in body &&
    Array.isArray((body as JsonServerPage<T>).data)
  );
}

async function fetchPaginated<T>(
  resource: string,
  query: GridQuery,
  searchFields: string[],
): Promise<PaginatedResponse<T>> {
  const qs = buildListQuery(query, searchFields);
  const response = await fetch(apiUrl(`/${resource}?${qs}`));
  if (!response.ok) {
    throw new Error(`Ошибка загрузки ${resource}`);
  }
  const body = (await response.json()) as T[] | JsonServerPage<T>;

  if (isPaginated<T>(body)) {
    return {
      data: body.data,
      total: body.items,
      page: query.page,
      perPage: query.perPage,
    };
  }

  const list = body as T[];
  return {
    data: list,
    total: list.length,
    page: query.page,
    perPage: query.perPage,
  };
}

export const fetchClients = (query: GridQuery) =>
  fetchPaginated<Client>('clients', query, ['name', 'email', 'company', 'manager']);

export const fetchDeals = (query: GridQuery) =>
  fetchPaginated<Deal>('deals', query, ['title', 'manager', 'stage']);

export const fetchTasks = (query: GridQuery) =>
  fetchPaginated<Task>('tasks', query, ['title', 'assignee', 'status']);

export async function fetchDashboardStats() {
  const parse = async (resource: string) => {
    const res = await fetch(apiUrl(`/${resource}?_page=1&_per_page=1`));
    const body = (await res.json()) as JsonServerPage<unknown> | unknown[];
    if (isPaginated(body)) return body.items;
    return Array.isArray(body) ? body.length : 0;
  };

  const [clients, deals, tasks] = await Promise.all([
    parse('clients'),
    parse('deals'),
    parse('tasks'),
  ]);

  const wonRes = await fetch(
    apiUrl(`/deals?_where=${encodeURIComponent(JSON.stringify({ stage: 'won' }))}&_page=1&_per_page=1`),
  );
  const wonBody = (await wonRes.json()) as JsonServerPage<unknown> | unknown[];
  const wonDeals = isPaginated(wonBody) ? wonBody.items : 0;

  return { clients, deals, tasks, wonDeals };
}
