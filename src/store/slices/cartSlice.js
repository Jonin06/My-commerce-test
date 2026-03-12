import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cartAPI } from '../../services/api';

// Async thunks для работы с MongoDB
const fetchCart = createAsyncThunk(
  'cart/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        // Если пользователь не авторизован, загружаем из localStorage
        const cartData = localStorage.getItem('cart');
        return cartData ? JSON.parse(cartData) : { items: [] };
      }
      
      const result = await cartAPI.getByUserId();
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.cart || { items: [] };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const addToCartAsync = createAsyncThunk(
  'cart/addItem',
  async ({ productId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        // Fallback к localStorage для неавторизованных пользователей
        return { productId, quantity, fallback: true };
      }
      
      const result = await cartAPI.addItem(productId, quantity);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.cart;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const updateCartQuantityAsync = createAsyncThunk(
  'cart/updateQuantity',
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { productId, quantity, fallback: true };
      }
      
      const result = await cartAPI.updateQuantity(productId, quantity);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.cart;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const removeFromCartAsync = createAsyncThunk(
  'cart/removeItem',
  async ({ productId }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        return { productId, fallback: true };
      }
      
      const result = await cartAPI.removeItem(productId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.cart;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const clearCartAsync = createAsyncThunk(
  'cart/clear',
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        localStorage.removeItem('cart');
        return { items: [] };
      }
      
      const result = await cartAPI.clear();
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return { items: [] };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// функция для загрузки корзины из localStorage (fallback)
function loadCartFromStorage() {
  try {
    const cartData = localStorage.getItem('cart');
    if(cartData) {
      const parsedCart = JSON.parse(cartData);
      return parsedCart;
    } else {
      return [];
    }
  } catch (error) {
    console.error('Error loading cart:', error);
    return [];
  }
}

// сохранение корзины в localStorage (fallback)
const saveCartToStorage = (items) => {
  try {
    const jsonString = JSON.stringify(items);
    localStorage.setItem('cart', jsonString);
  } catch (error) {
    console.error('Error saving cart:', error);
  }
};

const initialState = {
  items: loadCartFromStorage(),
  promoCode: null,
  discount: 0,
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Локальные действия для fallback (неавторизованные пользователи)
    addToCartLocal: (state, action) => {
      const productData = action.payload.product;
      let quantityValue = action.payload.quantity || 1;
      
      if (!productData || !productData.id) {
        console.error('Invalid product data:', productData);
        return;
      }

      const foundIndex = state.items.findIndex(item => 
        item.product && item.product.id === productData.id
      );
      
      if (foundIndex >= 0) {
        state.items[foundIndex].quantity += quantityValue;
      } else {
        const newItem = {
          id: Date.now(),
          product: productData,
          quantity: quantityValue,
        };
        state.items.push(newItem);
      }
      
      saveCartToStorage(state.items);
    },
    
    updateCartQuantityLocal: (state, action) => {
      const itemId = action.payload.cartItemId;
      const newQuantity = action.payload.quantity;
      
      const itemIndex = state.items.findIndex(item => item.id === itemId);
      
      if (itemIndex >= 0) {
        if (newQuantity <= 0) {
          state.items.splice(itemIndex, 1);
        } else {
          state.items[itemIndex].quantity = newQuantity;
        }
        saveCartToStorage(state.items);
      }
    },
    
    removeFromCartLocal: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveCartToStorage(state.items);
    },
    
    applyPromoCode: (state, action) => {
      state.promoCode = action.payload.code;
      state.discount = action.payload.discount;
    },
    
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Cart
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload && action.payload.items) {
          state.items = action.payload.items;
        }
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add to Cart
      .addCase(addToCartAsync.pending, (state) => {
        // Не показываем loading для fallback случаев
        const token = localStorage.getItem('token');
        if (token) {
          state.loading = true;
          state.error = null;
        }
      })
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload.fallback) {
          // Fallback для неавторизованных пользователей - не делаем ничего
          // Локальное действие уже выполнено
        } else if (action.payload && action.payload.items) {
          state.items = action.payload.items;
        }
      })
      .addCase(addToCartAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update Quantity
      .addCase(updateCartQuantityAsync.fulfilled, (state, action) => {
        if (action.payload.fallback) {
          cartSlice.caseReducers.updateCartQuantityLocal(state, {
            payload: { 
              cartItemId: action.payload.productId, 
              quantity: action.payload.quantity 
            }
          });
        } else if (action.payload && action.payload.items) {
          state.items = action.payload.items;
        }
      })
      // Remove from Cart
      .addCase(removeFromCartAsync.fulfilled, (state, action) => {
        if (action.payload.fallback) {
          cartSlice.caseReducers.removeFromCartLocal(state, {
            payload: action.payload.productId
          });
        } else if (action.payload && action.payload.items) {
          state.items = action.payload.items;
        }
      })
      // Clear Cart
      .addCase(clearCartAsync.fulfilled, (state, action) => {
        state.items = [];
        state.promoCode = null;
        state.discount = 0;
        if (action.payload.fallback) {
          saveCartToStorage([]);
        }
      });
  },
});

export const { 
  addToCartLocal, 
  updateCartQuantityLocal, 
  removeFromCartLocal, 
  applyPromoCode, 
  clearError 
} = cartSlice.actions;

// Универсальное действие для добавления в корзину
export const addToCartUniversal = (productData, quantity = 1) => (dispatch, getState) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    // Авторизованный пользователь - используем API
    dispatch(addToCartAsync({ 
      productId: productData._id || productData.id, 
      quantity 
    }));
  } else {
    // Неавторизованный пользователь - используем localStorage
    dispatch(addToCartLocal({ product: productData, quantity }));
  }
};

// Универсальное действие для обновления количества
export const updateCartQuantityUniversal = (itemId, productId, quantity) => (dispatch, getState) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    // Авторизованный пользователь - используем API
    dispatch(updateCartQuantityAsync({ productId, quantity }));
  } else {
    // Неавторизованный пользователь - используем localStorage
    dispatch(updateCartQuantityLocal({ cartItemId: itemId, quantity }));
  }
};

// Универсальное действие для удаления из корзины
export const removeFromCartUniversal = (itemId, productId) => (dispatch, getState) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    // Авторизованный пользователь - используем API
    dispatch(removeFromCartAsync({ productId }));
  } else {
    // Неавторизованный пользователь - используем localStorage
    dispatch(removeFromCartLocal(itemId));
  }
};

export default cartSlice.reducer;
export {
  fetchCart,
  addToCartAsync,
  updateCartQuantityAsync,
  removeFromCartAsync,
  clearCartAsync
};