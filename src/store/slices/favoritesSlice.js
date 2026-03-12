import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { favoriteAPI } from '../../services/api';

// Async thunks для работы с MongoDB
const fetchFavorites = createAsyncThunk(
  'favorites/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        // Если пользователь не авторизован, загружаем из localStorage
        const favoritesData = localStorage.getItem('favorites');
        return favoritesData ? JSON.parse(favoritesData) : [];
      }
      
      const result = await favoriteAPI.getByUserId();
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.favorites || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const toggleFavoriteAsync = createAsyncThunk(
  'favorites/toggle',
  async ({ productId }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { productId, fallback: true };
      }
      
      const result = await favoriteAPI.toggle(productId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return { action: result.action, favorite: result.favorite };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const removeFromFavoritesAsync = createAsyncThunk(
  'favorites/remove',
  async ({ productId }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { productId, fallback: true };
      }
      
      const result = await favoriteAPI.remove(productId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return { productId };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// загрузка избранного из localStorage (fallback)
function loadFavoritesFromStorage() {
  try {
    const favoritesString = localStorage.getItem('favorites');
    if(favoritesString !== null) {
      const parsed = JSON.parse(favoritesString);
      return parsed;
    } else {
      return [];
    }
  } catch (error) {
    console.error('Error loading favorites:', error);
    return [];
  }
}

// сохранение избранного в localStorage (fallback)
function saveFavoritesToStorage(items) {
  try {
    const stringified = JSON.stringify(items);
    localStorage.setItem('favorites', stringified);
  } catch (error) {
    console.error('Error saving favorites:', error);
  }
}

const initialState = {
  items: loadFavoritesFromStorage(),
  loading: false,
  error: null,
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    // Локальные действия для fallback (неавторизованные пользователи)
    toggleFavoriteLocal: (state, action) => {
      const productData = action.payload.product;
      
      if (!productData || !productData.id) {
        console.error('Invalid product data:', productData);
        return;
      }

      const foundIndex = state.items.findIndex(item => 
        item.id === productData.id
      );
      
      if (foundIndex >= 0) {
        state.items.splice(foundIndex, 1);
      } else {
        const newFavorite = {
          id: productData.id,
          product: productData,
          addedAt: Date.now(),
        };
        state.items.push(newFavorite);
      }
      
      saveFavoritesToStorage(state.items);
    },
    
    removeFromFavoritesLocal: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveFavoritesToStorage(state.items);
    },
    
    clearFavorites: (state) => {
      state.items = [];
      saveFavoritesToStorage([]);
    },
    
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Favorites
      .addCase(fetchFavorites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFavorites.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchFavorites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Toggle Favorite
      .addCase(toggleFavoriteAsync.pending, (state) => {
        // Не показываем loading для fallback случаев
        const token = localStorage.getItem('token');
        if (token) {
          state.loading = true;
          state.error = null;
        }
      })
      .addCase(toggleFavoriteAsync.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.fallback) {
          // Fallback для неавторизованных пользователей - не делаем ничего
          // Локальное действие уже выполнено
        } else {
          // Обновляем состояние на основе ответа от сервера
          if (action.payload.action === 'added' && action.payload.favorite) {
            state.items.push(action.payload.favorite);
          } else if (action.payload.action === 'removed') {
            state.items = state.items.filter(item => 
              item.productId !== action.payload.productId
            );
          }
        }
      })
      .addCase(toggleFavoriteAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Remove from Favorites
      .addCase(removeFromFavoritesAsync.fulfilled, (state, action) => {
        if (action.payload.fallback) {
          favoritesSlice.caseReducers.removeFromFavoritesLocal(state, {
            payload: action.payload.productId
          });
        } else {
          state.items = state.items.filter(item => 
            item.productId !== action.payload.productId
          );
        }
      });
  },
});

export const { 
  toggleFavoriteLocal, 
  removeFromFavoritesLocal, 
  clearFavorites, 
  clearError 
} = favoritesSlice.actions;

// Универсальное действие для переключения избранного
export const toggleFavoriteUniversal = (productData) => (dispatch, getState) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    // Авторизованный пользователь - используем API
    dispatch(toggleFavoriteAsync({ 
      productId: productData._id || productData.id 
    }));
  } else {
    // Неавторизованный пользователь - используем localStorage
    dispatch(toggleFavoriteLocal({ product: productData }));
  }
};

export {
  fetchFavorites,
  toggleFavoriteAsync,
  removeFromFavoritesAsync
};

export default favoritesSlice.reducer;
