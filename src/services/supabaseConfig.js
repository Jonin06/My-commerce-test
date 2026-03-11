// Конфигурация для Supabase с новыми Publishable ключами
export const supabaseConfig = {
  url: process.env.REACT_APP_SUPABASE_URL,
  anonKey: process.env.REACT_APP_SUPABASE_ANON_KEY,
  
  // Настройки аутентификации
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    flowType: 'pkce', // Используем PKCE flow для безопасности
  },
  
  // Настройки базы данных
  db: {
    schema: 'public',
  },
  
  // Глобальные настройки
  global: {
    headers: {
      'x-application-name': 'marketplace',
    },
  },
  
  // Настройки для работы с новыми Publishable ключами
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
};

// Проверка валидности URL
export const isValidSupabaseUrl = (url) => {
  if (!url) return false;
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.includes('supabase.co');
  } catch {
    return false;
  }
};

// Проверка валидности ключа (Publishable или JWT)
export const isValidSupabaseKey = (key) => {
  if (!key) return false;
  // Publishable ключ начинается с sb_publishable_
  // JWT ключ начинается с eyJ
  return key.startsWith('sb_publishable_') || key.startsWith('eyJ');
};

// Получение типа ключа
export const getKeyType = (key) => {
  if (!key) return 'invalid';
  if (key.startsWith('sb_publishable_')) return 'publishable';
  if (key.startsWith('eyJ')) return 'jwt';
  return 'unknown';
};
