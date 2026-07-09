/**
 * MARKIR - Auth Slice (Supabase Cloud)
 * Authentication via Supabase Auth + RBAC from profiles table.
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { supabase } from '../../config/supabaseClient';
import { fetchProfileByAuthId, mapProfileToUser } from '../../services/profileService';
import { AuthState, User } from '../../data/types';

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  error: null,
  isAuthenticated: false,
};

export const restoreSession = createAsyncThunk(
  'auth/restoreSession',
  async (_, { rejectWithValue }) => {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();

      if (error || !session) {
        return rejectWithValue('No active session');
      }

      const profile = await fetchProfileByAuthId(session.user.id);
      const user = mapProfileToUser(profile);

      return { user, token: session.access_token };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal memulihkan sesi';
      return rejectWithValue(message);
    }
  }
);

export const loginWithEmail = createAsyncThunk(
  'auth/loginWithEmail',
  async ({ email, password }: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error || !data.session) {
        return rejectWithValue(error?.message ?? 'Email atau password salah');
      }

      const profile = await fetchProfileByAuthId(data.user.id);
      const user = mapProfileToUser(profile);

      return { user, token: data.session.access_token };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan saat login';
      return rejectWithValue(message);
    }
  }
);

export const registerWithEmail = createAsyncThunk(
  'auth/registerWithEmail',
  async (
    {
      email,
      password,
      name,
      phone,
    }: { email: string; password: string; name: string; phone?: string },
    { rejectWithValue }
  ) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name, phone, role: 'user' },
        },
      });

      if (error || !data.user) {
        return rejectWithValue(error?.message ?? 'Registrasi gagal');
      }

      if (!data.session) {
        return rejectWithValue(
          'Registrasi berhasil. Silakan verifikasi email Anda sebelum login.'
        );
      }

      const profile = await fetchProfileByAuthId(data.user.id);
      const user = mapProfileToUser(profile);

      return { user, token: data.session.access_token };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan saat registrasi';
      return rejectWithValue(message);
    }
  }
);

export const loginWithGoogle = createAsyncThunk(
  'auth/loginWithGoogle',
  async (_, { rejectWithValue }) => {
    return rejectWithValue('Login Google belum tersedia. Gunakan email dan password.');
  }
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await supabase.auth.signOut();
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateUserBalance: (state, action: PayloadAction<number>) => {
      if (state.user) {
        state.user.balance = action.payload;
        state.user.e_wallet_balance = action.payload;
      }
    },
    setAuthFromSession: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(restoreSession.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(restoreSession.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      });

    builder
      .addCase(loginWithEmail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginWithEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginWithEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    builder
      .addCase(registerWithEmail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerWithEmail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(registerWithEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    builder
      .addCase(loginWithGoogle.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false;
      });

    builder.addCase(logoutUser.fulfilled, (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
    });
  },
});

export const { logout, clearError, updateUserBalance, setAuthFromSession } = authSlice.actions;
export default authSlice.reducer;
