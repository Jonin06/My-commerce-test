import { createSlice } from '@reduxjs/toolkit';

// загрузка избранного из localStorage
function loadFavoritesFromStorage() {
  try {
    const favoritesString = localStorage.getItem('favorites');
    if(favoritesString !== null) {
      const parsed = JSON.parse(favoritesString);
      return parsed;
    } else {
      const empty = [];
      return empty;
    }
  } catch (error) {
    console.error('Error loading favorites:', error);
    return [];
  }
}

// сохранение избранного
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
    toggleFavorite: (state, action) => {
      const productData = action.payload.product;
      
      // проверяем продукт
      if (!productData) {
        console.error('Invalid product data:', productData);
        return;
      }
      if(!productData.id) {
        console.error('Invalid product data:', productData);
        return;
      }

      // ищем в массиве
      let foundIndex = -1;
      for(let i = 0; i < state.items.length; i++) {
        const currentItem = state.items[i];
        if(currentItem.id === productData.id) {
          foundIndex = i;
          break;
        }
      }
      
      if (foundIndex >= 0) {
        // если нашли - удаляем
        state.items.splice(foundIndex, 1);
      } else {
        // если не нашли - добавляем
        const timestamp = Date.now();
        const newFavorite = {
          id: productData.id,
          product: productData,
          addedAt: timestamp,
        };
        state.items.push(newFavorite);
      }
      
      // сохраняем изменения
      const currentItems = state.items;
      saveFavoritesToStorage(currentItems);
    },
    
    removeFromFavorites: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveFavoritesToStorage(state.items);
    },
    
    clearFavorites: (state) => {
      state.items = [];
      saveFavoritesToStorage([]);
    },
  },
});

export const { toggleFavorite, removeFromFavorites, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
