import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchDeals } from '../../api/resources';
import type { Deal, GridQuery, PaginatedResponse } from '../../types';

export const loadDeals = createAsyncThunk('deals/load', (query: GridQuery) => fetchDeals(query));

type DealsState = {
  items: Deal[];
  total: number;
  query: GridQuery;
  loading: boolean;
  error: string | null;
};

const dealsSlice = createSlice({
  name: 'deals',
  initialState: {
    items: [],
    total: 0,
    query: { page: 1, perPage: 25, sortField: 'amount', sortOrder: 'desc' as const },
    loading: false,
    error: null,
  } as DealsState,
  reducers: {
    setDealsQuery(state, action: { payload: Partial<GridQuery> }) {
      state.query = { ...state.query, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadDeals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadDeals.fulfilled, (state, action: { payload: PaginatedResponse<Deal> }) => {
        state.loading = false;
        state.items = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(loadDeals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Не удалось загрузить сделки';
      });
  },
});

export const { setDealsQuery } = dealsSlice.actions;
export default dealsSlice.reducer;
