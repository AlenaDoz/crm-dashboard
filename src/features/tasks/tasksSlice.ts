import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchTasks } from '../../api/resources';
import type { GridQuery, PaginatedResponse, Task } from '../../types';

export const loadTasks = createAsyncThunk('tasks/load', (query: GridQuery) => fetchTasks(query));

type TasksState = {
  items: Task[];
  total: number;
  query: GridQuery;
  loading: boolean;
  error: string | null;
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    total: 0,
    query: { page: 1, perPage: 25, sortField: 'dueDate', sortOrder: 'asc' as const },
    loading: false,
    error: null,
  } as TasksState,
  reducers: {
    setTasksQuery(state, action: { payload: Partial<GridQuery> }) {
      state.query = { ...state.query, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTasks.fulfilled, (state, action: { payload: PaginatedResponse<Task> }) => {
        state.loading = false;
        state.items = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(loadTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Не удалось загрузить задачи';
      });
  },
});

export const { setTasksQuery } = tasksSlice.actions;
export default tasksSlice.reducer;
