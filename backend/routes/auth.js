const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

const router = express.Router();

// Генерация JWT токена
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Регистрация
router.post('/register', async (req, res) => {
  try {
    console.log('📝 Попытка регистрации:', req.body.email);
    const { name, email, phone, password } = req.body;

    // Проверяем, существует ли пользователь
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('❌ Пользователь уже существует:', email);
      return res.status(400).json({ 
        success: false, 
        message: 'Пользователь с таким email уже существует' 
      });
    }

    // Создаем пользователя
    const user = new User({ name, email, phone, password });
    await user.save();
    console.log('✅ Пользователь создан:', user._id);

    // Создаем пустую корзину для нового пользователя
    const cart = new Cart({ userId: user._id, items: [] });
    await cart.save();
    console.log('✅ Корзина создана для пользователя:', user._id);

    // Генерируем токен
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      user,
      token,
    });
  } catch (error) {
    console.error('❌ Ошибка регистрации:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при регистрации' 
    });
  }
});

// Вход
router.post('/login', async (req, res) => {
  try {
    console.log('🔐 Попытка входа:', req.body.email);
    const { email, password } = req.body;

    // Находим пользователя
    const user = await User.findOne({ email });
    if (!user) {
      console.log('❌ Пользователь не найден:', email);
      return res.status(400).json({ 
        success: false, 
        message: 'Неверный email или пароль' 
      });
    }

    // Проверяем пароль
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      console.log('❌ Неверный пароль для:', email);
      return res.status(400).json({ 
        success: false, 
        message: 'Неверный email или пароль' 
      });
    }

    console.log('✅ Успешный вход:', user._id);

    // Генерируем токен
    const token = generateToken(user._id);

    res.json({
      success: true,
      user,
      token,
    });
  } catch (error) {
    console.error('❌ Ошибка входа:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при входе' 
    });
  }
});

// Получение профиля пользователя
router.get('/profile', auth, async (req, res) => {
  try {
    res.json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    console.error('Ошибка получения профиля:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера' 
    });
  }
});

// Обновление профиля
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, phone, addresses } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, addresses },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error('Ошибка обновления профиля:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при обновлении профиля' 
    });
  }
});

module.exports = router;