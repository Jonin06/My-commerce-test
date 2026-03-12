import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { notificationAPI } from '../../services/api';

// Async thunks для работы с MongoDB
const fetchNotifications = createAsyncThunk(
  'notifications/fetch', 
  async (userId, { rejectWithValue }) => {
    try {
      if (!userId) {
        // Fallback для неавторизованных пользователей
        const savedNotifications = localStorage.getItem('notifications');
        return savedNotifications ? JSON.parse(savedNotifications) : [];
      }
      
      const result = await notificationAPI.getByUserId(userId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.notifications || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const markAsRead = createAsyncThunk(
  'notifications/markAsRead', 
  async ({ notificationId, userId }, { rejectWithValue }) => {
    try {
      if (!userId) {
        // Fallback для неавторизованных пользователей
        return { notificationId, fallback: true };
      }
      
      const result = await notificationAPI.markAsRead(notificationId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.notification;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const markAllAsRead = createAsyncThunk(
  'notifications/markAllAsRead', 
  async (userId, { rejectWithValue }) => {
    try {
      if (!userId) {
        // Fallback для неавторизованных пользователей
        return { fallback: true };
      }
      
      const result = await notificationAPI.markAllAsRead(userId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      
      // Получаем обновленный список уведомлений
      const updatedResult = await notificationAPI.getByUserId(userId);
      return updatedResult.notifications || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const createNotification = createAsyncThunk(
  'notifications/create',
  async (notificationData, { rejectWithValue }) => {
    try {
      const result = await notificationAPI.create(notificationData);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.notification;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    // Локальные действия для fallback
    markAsReadLocal: (state, action) => {
      const notificationId = action.payload;
      const index = state.items.findIndex(item => item.id === notificationId);
      if (index >= 0) {
        state.items[index].read = true;
        localStorage.setItem('notifications', JSON.stringify(state.items));
      }
    },
    
    markAllAsReadLocal: (state) => {
      state.items = state.items.map(item => ({ ...item, read: true }));
      localStorage.setItem('notifications', JSON.stringify(state.items));
    },
    
    addNotificationLocal: (state, action) => {
      const newNotification = {
        id: Date.now(),
        ...action.payload,
        read: false,
        createdAt: new Date().toISOString(),
      };
      state.items.unshift(newNotification);
      localStorage.setItem('notifications', JSON.stringify(state.items));
    },
    
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Notifications
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // Fallback к localStorage
        const savedNotifications = localStorage.getItem('notifications');
        if (savedNotifications) {
          state.items = JSON.parse(savedNotifications);
        }
      })
      // Mark as Read
      .addCase(markAsRead.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(markAsRead.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.fallback) {
          notificationsSlice.caseReducers.markAsReadLocal(state, {
            payload: action.payload.notificationId
          });
        } else {
          const index = state.items.findIndex(item => item.id === action.payload.id);
          if (index >= 0) {
            state.items[index] = action.payload;
          }
        }
      })
      .addCase(markAsRead.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Mark All as Read
      .addCase(markAllAsRead.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(markAllAsRead.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.fallback) {
          notificationsSlice.caseReducers.markAllAsReadLocal(state);
        } else {
          state.items = action.payload;
        }
      })
      .addCase(markAllAsRead.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create Notification
      .addCase(createNotification.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      });
  },
});

export const { 
  markAsReadLocal, 
  markAllAsReadLocal, 
  addNotificationLocal, 
  clearError 
} = notificationsSlice.actions;

export {
  fetchNotifications,
  markAsRead,
  markAllAsRead,
  createNotification
};

export default notificationsSlice.reducer;
