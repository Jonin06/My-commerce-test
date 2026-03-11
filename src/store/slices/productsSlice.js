import { createSlice } from '@reduxjs/toolkit';
import { products } from '../../utils/mockData';

// получаем продукты из localStorage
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

// получаем недавно просмотренные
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
    fetchProducts: (state) => {
      const storedProducts = localStorage.getItem('products');
      if(storedProducts) {
        const parsed = JSON.parse(storedProducts);
        if(parsed.length > 0) {
          state.items = parsed;
        } else {
          state.items = products;
        }
      } else {
        state.items = products;
      }
    },
    addProduct: (state, action) => {
      const productPayload = action.payload;
      const currentTime = Date.now();
      
      // создаем новый продукт
      const newProduct = {
        ...productPayload,
        id: currentTime,
        rating: '0.0',
        reviews: 0,
        badge: 'Новинка',
        inStock: true,
      };
      
      // добавляем в начало массива
      const updatedItems = [newProduct, ...state.items];
      state.items = updatedItems;
      
      // сохраняем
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
  },
});

export const { fetchProducts, addProduct, addToRecentlyViewed, setFilters, setSortBy } = productsSlice.actions;
export default productsSlice.reducer;
