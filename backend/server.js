require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const initDatabase = require('./utils/initDatabase');

// Подключение к базе данных
connectDB().then(() => {
  // Инициализируем тестовые данные после подключения
  initDatabase();
});

const app = express();

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://your-frontend-domain.com' 
    : 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/favorites', require('./routes/favorites'));

// Базовый маршрут
app.get('/', (req, res) => {
  res.json({ 
    message: 'Marketplace API работает!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      cart: '/api/cart',
      favorites: '/api/favorites',
    }
  });
});

// Обработка 404
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Маршрут не найден' 
  });
});

// Глобальная обработка ошибок
app.use((error, req, res, next) => {
  console.error('Глобальная ошибка:', error);
  res.status(500).json({ 
    success: false, 
    message: 'Внутренняя ошибка сервера' 
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
  console.log(`📱 API доступно по адресу: http://localhost:${PORT}`);
  console.log(`📚 Документация: http://localhost:${PORT}/`);
});

module.exports = app;