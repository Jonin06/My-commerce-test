import { createSlice } from '@reduxjs/toolkit';

// функция для загрузки корзины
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
    const emptyArray = [];
    return emptyArray;
  }
}

// сохранение корзины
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
    addToCart: (state, action) => {
      const productData = action.payload.product;
      let quantityValue = action.payload.quantity;
      if(!quantityValue) {
        quantityValue = 1;
      }
      
      // проверка продукта
      if (!productData) {
        console.error('Invalid product data:', productData);
        return;
      }
      if(!productData.id) {
        console.error('Invalid product data:', productData);
        return;
      }

      // ищем существующий товар
      let foundIndex = -1;
      for(let i = 0; i < state.items.length; i++) {
        if(state.items[i].product.id === productData.id) {
          foundIndex = i;
          break;
        }
      }
      
      if (foundIndex >= 0) {
        // если нашли - увеличиваем количество
        const currentQty = state.items[foundIndex].quantity;
        const newQty = currentQty + quantityValue;
        state.items[foundIndex].quantity = newQty;
      } else {
        // если не нашли - добавляем новый
        const newItem = {
          id: Date.now(),
          product: productData,
          quantity: quantityValue,
        };
        state.items.push(newItem);
      }
      
      // сохраняем
      saveCartToStorage(state.items);
    },
    
    updateCartQuantity: (state, action) => {
      const itemId = action.payload.cartItemId;
      const newQuantity = action.payload.quantity;
      
      // ищем индекс
      let itemIndex = -1;
      for(let i = 0; i < state.items.length; i++) {
        if(state.items[i].id === itemId) {
          itemIndex = i;
        }
      }
      
      if (itemIndex >= 0) {
        if (newQuantity <= 0) {
          // удаляем если 0 или меньше
          state.items.splice(itemIndex, 1);
        } else {
          // обновляем количество
          state.items[itemIndex].quantity = newQuantity;
        }
        const updatedItems = state.items;
        saveCartToStorage(updatedItems);
      }
    },
    
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      saveCartToStorage(state.items);
    },
    
    clearCart: (state) => {
      state.items = [];
      state.promoCode = null;
      state.discount = 0;
      saveCartToStorage([]);
    },
    
    applyPromoCode: (state, action) => {
      state.promoCode = action.payload.code;
      state.discount = action.payload.discount;
    },
  },
});

export const { addToCart, updateCartQuantity, removeFromCart, clearCart, applyPromoCode } = cartSlice.actions;
export default cartSlice.reducer;
