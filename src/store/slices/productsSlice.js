import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productAPI } from '../../services/api';
import { products } from '../../utils/mockData';

// Async thunks для работы с MongoDB
const fetchProducts = createAsyncThunk(
  'products/fetch',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const result = await productAPI.getAll(filters);
      if (!result.success) {
        // Fallback к mock данным при ошибке
        console.warn('MongoDB недоступна, используем mock данные:', result.error);
        return products;
      }
      return result.products;
    } catch (error) {
      console.warn('MongoDB недоступна, используем mock данные:', error.message);
      return products;
    }
  }
);

const fetchProductById = createAsyncThunk(
  'products/fetchById',
  async (productId, { rejectWithValue }) => {
    try {
      const result = await productAPI.getById(productId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.product;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const addProductAsync = createAsyncThunk(
  'products/add',
  async (productData, { rejectWithValue }) => {
    try {
      const result = await productAPI.create(productData);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.product;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// получаем продукты из localStorage (fallback)
const savedProducts = localStorage.getItem('products');
let productsArray = [];
if(savedProducts) {
  const parsed = JSON.parse(savedProducts);
  if(parsed.length > 0) {
    productsArray = parsed;
  } else {
    productsArray = products;
  }
} else {
  productsArray = products;
}

// получаем недавно просмотренные из localStorage
const savedRecentlyViewed = localStorage.getItem('recentlyViewed');
let recentlyViewedArray = [];
if(savedRecentlyViewed) {
  recentlyViewedArray = JSON.parse(savedRecentlyViewed);
}

const initialState = {
  items: productsArray,
  recentlyViewed: recentlyViewedArray,
  filters: {
    category: [],
    priceRange: [0, 100000],
    rating: 0,
    brands: [],
  },
  sortBy: 'popular',
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // Локальные действия для fallback
    addProductLocal: (state, action) => {
      const productPayload = action.payload;
      const currentTime = Date.now();
      
      const newProduct = {
        ...productPayload,
        id: currentTime,
        rating: '0.0',
        reviews: 0,
        badge: 'Новинка',
        inStock: true,
      };
      
      const updatedItems = [newProduct, ...state.items];
      state.items = updatedItems;
      
      const jsonString = JSON.stringify(state.items);
      localStorage.setItem('products', jsonString);
    },
    
    addToRecentlyViewed: (state, action) => {
      const product = action.payload;
      const productId = product.id;
      
      // фильтруем чтобы убрать дубликаты
      let filteredArray = [];
      for(let i = 0; i < state.recentlyViewed.length; i++) {
        if(state.recentlyViewed[i].id !== productId) {
          filteredArray.push(state.recentlyViewed[i]);
        }
      }
      
      // добавляем в начало
      const newArray = [product, ...filteredArray];
      
      // оставляем только 10
      const slicedArray = newArray.slice(0, 10);
      state.recentlyViewed = slicedArray;
      
      // сохраняем
      const stringified = JSON.stringify(state.recentlyViewed);
      localStorage.setItem('recentlyViewed', stringified);
    },
    
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        // Сохраняем в localStorage как fallback
        localStorage.setItem('products', JSON.stringify(action.payload));
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // При ошибке используем данные из localStorage
        const savedProducts = localStorage.getItem('products');
        if (savedProducts) {
          state.items = JSON.parse(savedProducts);
        } else {
          state.items = products;
        }
      })
      // Fetch Product by ID
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        // Можно добавить продукт в кэш или обновить существующий
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Product
      .addCase(addProductAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addProductAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.items = [action.payload, ...state.items];
        localStorage.setItem('products', JSON.stringify(state.items));
      })
      .addCase(addProductAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        // Fallback к локальному добавлению
        if (action.meta.arg) {
          productsSlice.caseReducers.addProductLocal(state, { payload: action.meta.arg });
        }
      });
  },
});

export const { 
  addProductLocal, 
  addToRecentlyViewed, 
  setFilters, 
  setSortBy, 
  clearError 
} = productsSlice.actions;

export {
  fetchProducts,
  fetchProductById,
  addProductAsync
};

export default productsSlice.reducer;
