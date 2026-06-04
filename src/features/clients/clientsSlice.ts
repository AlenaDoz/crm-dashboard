import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchClients } from '../../api/resources';
import type { Client, GridQuery, PaginatedResponse } from '../../types';

export const loadClients = createAsyncThunk('clients/load', (query: GridQuery) => fetchClients(query));

type ClientsState = {
  items: Client[];
  total: number;
  query: GridQuery;
  loading: boolean;
  error: string | null;
};

const initialQuery: GridQuery = { page: 1, perPage: 25, sortField: 'name', sortOrder: 'asc' };

const clientsSlice = createSlice({
  name: 'clients',
  initialState: {
    items: [],
    total: 0,
    query: initialQuery,
    loading: false,
    error: null,
  } as ClientsState,
  reducers: {
    setClientsQuery(state, action: { payload: Partial<GridQuery> }) {
      state.query = { ...state.query, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadClients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadClients.fulfilled, (state, action: { payload: PaginatedResponse<Client> }) => {
        state.loading = false;
        state.items = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(loadClients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Не удалось загрузить клиентов';
      });
  },
});

export const { setClientsQuery } = clientsSlice.actions;
export default clientsSlice.reducer;
