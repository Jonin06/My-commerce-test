// API клиент для работы с MongoDB через backend сервер
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Получение токена из localStorage
const getToken = () => localStorage.getItem('token');

// Базовый HTTP клиент
const apiClient = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    console.log('🌐 HTTP: Запрос к', url, options.method || 'GET');
    const response = await fetch(url, config);
    const data = await response.json();
    
    console.log('🌐 HTTP: Ответ', response.status, data);
    
    if (!response.ok) {
      throw new Error(data.message || 'Ошибка API');
    }
    
    return data;
  } catch (error) {
    console.error(`🌐 HTTP: Ошибка (${endpoint}):`, error);
    throw error;
  }
};

// API для пользователей
export const userAPI = {
  // Регистрация пользователя
  async register(userData) {
    try {
      console.log('🌐 API: Отправка запроса на регистрацию:', userData.email);
      const result = await apiClient('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
      
      console.log('🌐 API: Ответ сервера:', result);
      
      if (result.success && result.token) {
        localStorage.setItem('token', result.token);
        console.log('🌐 API: Токен сохранен');
      }
      
      return result;
    } catch (error) {
      console.log('🌐 API: Ошибка регистрации:', error.message);
      return { error: error.message, success: false };
    }
  },

  // Вход пользователя
  async login(email, password) {
    try {
      console.log('🌐 API: Отправка запроса на вход:', email);
      const result = await apiClient('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      
      console.log('🌐 API: Ответ сервера:', result);
      
      if (result.success && result.token) {
        localStorage.setItem('token', result.token);
        console.log('🌐 API: Токен сохранен');
      }
      
      return result;
    } catch (error) {
      console.log('🌐 API: Ошибка входа:', error.message);
      return { error: error.message, success: false };
    }
  },

  // Обновление профиля
  async updateProfile(updateData) {
    try {
      const result = await apiClient('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(updateData),
      });
      
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },

  // Получение профиля
  async getProfile() {
    try {
      const result = await apiClient('/auth/profile');
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },
};
// API для товаров
export const productAPI = {
  // Получение всех товаров
  async getAll(filters = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      if (filters.category && filters.category.length > 0) {
        filters.category.forEach(cat => queryParams.append('category', cat));
      }
      
      if (filters.priceRange) {
        queryParams.append('minPrice', filters.priceRange[0]);
        queryParams.append('maxPrice', filters.priceRange[1]);
      }
      
      if (filters.rating && filters.rating > 0) {
        queryParams.append('rating', filters.rating);
      }
      
      if (filters.search) {
        queryParams.append('search', filters.search);
      }
      
      const query = queryParams.toString();
      const endpoint = `/products${query ? `?${query}` : ''}`;
      
      const result = await apiClient(endpoint);
      return result;
    } catch (error) {
      // Fallback к mock данным при ошибке
      console.warn('Backend недоступен, используем mock данные:', error.message);
      const { products } = await import('../utils/mockData');
      return { products, success: true };
    }
  },

  // Получение товара по ID
  async getById(productId) {
    try {
      const result = await apiClient(`/products/${productId}`);
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },

  // Создание товара (требует авторизации)
  async create(productData) {
    try {
      const result = await apiClient('/products', {
        method: 'POST',
        body: JSON.stringify(productData),
      });
      
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },
};
// API для корзины
export const cartAPI = {
  // Получение корзины пользователя
  async getByUserId() {
    try {
      const result = await apiClient('/cart');
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },

  // Добавление товара в корзину
  async addItem(productId, quantity = 1) {
    try {
      const result = await apiClient('/cart/add', {
        method: 'POST',
        body: JSON.stringify({ productId, quantity }),
      });
      
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },

  // Обновление количества товара
  async updateQuantity(productId, quantity) {
    try {
      const result = await apiClient('/cart/update', {
        method: 'PUT',
        body: JSON.stringify({ productId, quantity }),
      });
      
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },

  // Удаление товара из корзины
  async removeItem(productId) {
    try {
      const result = await apiClient('/cart/update', {
        method: 'PUT',
        body: JSON.stringify({ productId, quantity: 0 }),
      });
      
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },

  // Очистка корзины
  async clear() {
    try {
      const result = await apiClient('/cart/clear', {
        method: 'DELETE',
      });
      
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },
};
// API для избранного
export const favoriteAPI = {
  // Получение избранного пользователя
  async getByUserId() {
    try {
      const result = await apiClient('/favorites');
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },

  // Переключение избранного
  async toggle(productId) {
    try {
      const result = await apiClient('/favorites/toggle', {
        method: 'POST',
        body: JSON.stringify({ productId }),
      });
      
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },

  // Удаление из избранного
  async remove(productId) {
    try {
      const result = await apiClient('/favorites/toggle', {
        method: 'POST',
        body: JSON.stringify({ productId }),
      });
      
      return result;
    } catch (error) {
      return { error: error.message, success: false };
    }
  },
};

// API для уведомлений (заглушка)
export const notificationAPI = {
  async getByUserId() {
    return { notifications: [], success: true };
  },
  
  async create(notificationData) {
    return { notification: notificationData, success: true };
  },
  
  async markAsRead(notificationId) {
    return { notification: { id: notificationId, read: true }, success: true };
  },
  
  async markAllAsRead() {
    return { success: true };
  },
};

export default {
  userAPI,
  productAPI,
  cartAPI,
  favoriteAPI,
  notificationAPI,
};