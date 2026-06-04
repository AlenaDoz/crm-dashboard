import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loginRequest } from '../../api/auth';
import type { User } from '../../types';

type AuthState = {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
};

const STORAGE_KEY = 'crm_auth';

function loadPersisted(): Pick<AuthState, 'user' | 'token'> {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, token: null };
    return JSON.parse(raw) as Pick<AuthState, 'user' | 'token'>;
  } catch {
    return { user: null, token: null };
  }
}

const persisted = loadPersisted();
if (persisted.token) {
  sessionStorage.setItem('crm_token', persisted.token);
}

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }) => {
    const user = await loginRequest(email, password);
    const token = btoa(`${user.id}:${user.role}`);
    return { user, token };
  },
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: persisted.user,
    token: persisted.token,
    loading: false,
    error: null,
  } as AuthState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      sessionStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem('crm_token');
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action: PayloadAction<{ user: User; token: string }>) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload));
        sessionStorage.setItem('crm_token', action.payload.token);
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Ошибка входа';
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
