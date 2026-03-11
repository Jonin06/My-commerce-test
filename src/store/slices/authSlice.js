import { createSlice } from '@reduxjs/toolkit';

const mockUser = {
  id: '1',
  email: 'user@example.com',
  user_metadata: {
    name: 'David',
    phone: '+7 999 123 45 67'
  }
};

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
    login: (state, action) => {
      state.user = { ...mockUser, ...action.payload };
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('user');
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, user_metadata: { ...state.user.user_metadata, ...action.payload } };
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    initAuth: (state) => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        state.user = JSON.parse(savedUser);
        state.isAuthenticated = true;
      }
      state.loading = false;
    }
  },
});

export const { setUser, login, logout, updateUser, initAuth } = authSlice.actions;
export default authSlice.reducer;
