const express = require('express');
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

const router = express.Router();

// Получение корзины пользователя
router.get('/', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id })
      .populate('items.productId');
    
    if (!cart) {
      return res.json({
        success: true,
        cart: { items: [] },
      });
    }

    res.json({
      success: true,
      cart,
    });
  } catch (error) {
    console.error('Ошибка получения корзины:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при получении корзины' 
    });
  }
});

// Добавление товара в корзину
router.post('/add', auth, async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    let cart = await Cart.findOne({ userId: req.user._id });
    
    if (!cart) {
      cart = new Cart({ userId: req.user._id, items: [] });
    }
    
    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );
    
    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, quantity });
    }
    
    await cart.save();
    
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.productId');
    
    res.json({
      success: true,
      cart: populatedCart,
    });
  } catch (error) {
    console.error('Ошибка добавления в корзину:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при добавлении в корзину' 
    });
  }
});

// Обновление количества товара
router.put('/update', auth, async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    
    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: 'Корзина не найдена' 
      });
    }
    
    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );
    
    if (itemIndex > -1) {
      if (quantity <= 0) {
        cart.items.splice(itemIndex, 1);
      } else {
        cart.items[itemIndex].quantity = quantity;
      }
      
      await cart.save();
    }
    
    const populatedCart = await Cart.findById(cart._id)
      .populate('items.productId');
    
    res.json({
      success: true,
      cart: populatedCart,
    });
  } catch (error) {
    console.error('Ошибка обновления корзины:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при обновлении корзины' 
    });
  }
});

// Очистка корзины
router.delete('/clear', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }
    
    res.json({
      success: true,
      cart: { items: [] },
    });
  } catch (error) {
    console.error('Ошибка очистки корзины:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при очистке корзины' 
    });
  }
});

module.exports = router;