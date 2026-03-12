import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userAPI } from '../../services/api';

// Async thunks для работы с MongoDB
const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      console.log('🔐 Попытка входа:', email);
      const result = await userAPI.login(email, password);
      if (!result.success) {
        console.log('❌ Ошибка входа:', result.error);
        return rejectWithValue(result.error);
      }
      console.log('✅ Успешный вход:', result.user);
      localStorage.setItem('user', JSON.stringify(result.user));
      return result.user;
    } catch (error) {
      console.log('❌ Исключение при входе:', error.message);
      return rejectWithValue(error.message);
    }
  }
);

const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      console.log('📝 Попытка регистрации:', userData.email);
      const result = await userAPI.register(userData);
      if (!result.success) {
        console.log('❌ Ошибка регистрации:', result.error);
        return rejectWithValue(result.error);
      }
      console.log('✅ Успешная регистрация:', result.user);
      localStorage.setItem('user', JSON.stringify(result.user));
      return result.user;
    } catch (error) {
      console.log('❌ Исключение при регистрации:', error.message);
      return rejectWithValue(error.message);
    }
  }
);

const updateUserProfile = createAsyncThunk(
  'auth/updateProfile',
  async (updateData, { rejectWithValue }) => {
    try {
      const result = await userAPI.updateProfile(updateData);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      localStorage.setItem('user', JSON.stringify(result.user));
      return result.user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem('user');
    },
    initAuth: (state) => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        try {
          state.user = JSON.parse(savedUser);
          state.isAuthenticated = true;
        } catch (error) {
          localStorage.removeItem('user');
        }
      }
      state.loading = false;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Profile
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setUser, logout, initAuth, clearError } = authSlice.actions;

export {
  loginUser,
  registerUser,
  updateUserProfile
};

export default authSlice.reducer;
