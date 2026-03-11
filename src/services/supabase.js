import { createClient } from '@supabase/supabase-js';

// Получаем credentials из .env
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

console.log('🔧 Supabase URL:', supabaseUrl);
console.log('🔧 Supabase Key:', supabaseAnonKey ? 'Present' : 'Missing');

// Создаем Supabase клиент (или null если нет credentials)
export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

if (supabase) {
  console.log('✅ Supabase client created');
} else {
  console.warn('⚠️ Supabase not configured - using mock data');
}

// Заглушки для сервисов (чтобы не было ошибок)
export const authService = {
  signUp: async () => ({ data: null, error: new Error('Supabase not configured') }),
  signIn: async () => ({ data: null, error: new Error('Supabase not configured') }),
  signOut: async () => ({ error: null }),
  getCurrentUser: async () => null,
  updateUser: async () => ({ data: null, error: null }),
};

export const productsService = {
  getAll: async () => ({ data: [], error: null }),
  getById: async () => ({ data: null, error: null }),
  getByCategory: async () => ({ data: [], error: null }),
  search: async () => ({ data: [], error: null }),
};

export const cartService = {
  getCart: async () => ({ data: [], error: null }),
  addToCart: async () => ({ data: [], error: null }),
  updateQuantity: async () => ({ data: [], error: null }),
  removeFromCart: async () => ({ error: null }),
  clearCart: async () => ({ error: null }),
};

export const favoritesService = {
  getFavorites: async () => ({ data: [], error: null }),
  addToFavorites: async () => ({ data: [], error: null }),
  removeFromFavorites: async () => ({ error: null }),
  isFavorite: async () => false,
};

export const notificationsService = {
  getNotifications: async () => ({ data: [], error: null }),
  markAsRead: async () => ({ data: [], error: null }),
  markAllAsRead: async () => ({ data: [], error: null }),
};