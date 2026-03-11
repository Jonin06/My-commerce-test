import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { notificationsService } from '../../services/supabase';

export const fetchNotifications = createAsyncThunk('notifications/fetch', async (userId) => {
  const { data, error } = await notificationsService.getNotifications(userId);
  if (error) throw error;
  return data;
});

export const markAsRead = createAsyncThunk('notifications/markAsRead', async (notificationId) => {
  const { data, error } = await notificationsService.markAsRead(notificationId);
  if (error) throw error;
  return data[0];
});

export const markAllAsRead = createAsyncThunk('notifications/markAllAsRead', async (userId) => {
  const { data, error } = await notificationsService.markAllAsRead(userId);
  if (error) throw error;
  return data;
});

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(markAsRead.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index >= 0) {
          state.items[index] = action.payload;
        }
      })
      .addCase(markAllAsRead.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export default notificationsSlice.reducer;
