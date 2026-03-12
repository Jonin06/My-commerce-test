const express = require('express');
const Product = require('../models/Product');
const { mockProducts } = require('../utils/mockData');
const auth = require('../middleware/auth');

const router = express.Router();

// Проверка подключения к MongoDB
const isMongoConnected = () => {
  const mongoose = require('mongoose');
  return mongoose.connection.readyState === 1;
};

// Получение всех товаров
router.get('/', async (req, res) => {
  try {
    const { category, minPrice, maxPrice, rating, search, page = 1, limit = 20 } = req.query;
    
    // Если MongoDB недоступна, используем mock данные
    if (!isMongoConnected()) {
      console.log('📦 Используем mock данные для товаров');
      return res.json({
        success: true,
        products: mockProducts,
        pagination: {
          page: 1,
          pages: 1,
          total: mockProducts.length,
        },
      });
    }
    
    let query = {};
    
    // Фильтры
    if (category) {
      query.category = { $in: Array.isArray(category) ? category : [category] };
    }
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }
    
    if (search) {
      query.$text = { $search: search };
    }

    const products = await Product.find(query)
      .populate('sellerId', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Product.countDocuments(query);

    res.json({
      success: true,
      products,
      pagination: {
        page: Number(page),
        pages: Math.ceil(total / limit),
        total,
      },
    });
  } catch (error) {
    console.error('Ошибка получения товаров:', error);
    
    // Fallback к mock данным при ошибке
    console.log('📦 Fallback к mock данным');
    res.json({
      success: true,
      products: mockProducts,
      pagination: {
        page: 1,
        pages: 1,
        total: mockProducts.length,
      },
    });
  }
});

// Получение товара по ID
router.get('/:id', async (req, res) => {
  try {
    // Если MongoDB недоступна, используем mock данные
    if (!isMongoConnected()) {
      const product = mockProducts.find(p => p._id === req.params.id);
      if (!product) {
        return res.status(404).json({ 
          success: false, 
          message: 'Товар не найден' 
        });
      }
      return res.json({
        success: true,
        product,
      });
    }
    
    const product = await Product.findById(req.params.id)
      .populate('sellerId', 'name email');
    
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: 'Товар не найден' 
      });
    }

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    console.error('Ошибка получения товара:', error);
    
    // Fallback к mock данным
    const product = mockProducts.find(p => p._id === req.params.id);
    if (product) {
      res.json({
        success: true,
        product,
      });
    } else {
      res.status(500).json({ 
        success: false, 
        message: 'Ошибка сервера при получении товара' 
      });
    }
  }
});

// Создание товара (требует авторизации)
router.post('/', auth, async (req, res) => {
  try {
    const { name, description, price, oldPrice, discount, image, category, badge } = req.body;
    
    // Если MongoDB недоступна, используем mock данные
    if (!isMongoConnected()) {
      const newProduct = {
        _id: Date.now().toString(),
        id: Date.now().toString(),
        name,
        description,
        price,
        oldPrice,
        discount: discount || 0,
        rating: 0,
        reviews: 0,
        image,
        category,
        badge: badge || 'Новинка',
        inStock: true,
        sellerId: req.user._id,
        createdAt: new Date(),
      };
      
      mockProducts.push(newProduct);
      
      return res.status(201).json({
        success: true,
        product: newProduct,
      });
    }
    
    const product = new Product({
      name,
      description,
      price,
      oldPrice,
      discount: discount || 0,
      image,
      category,
      badge: badge || 'Новинка',
      sellerId: req.user._id,
    });
    
    await product.save();
    
    const populatedProduct = await Product.findById(product._id)
      .populate('sellerId', 'name email');
    
    res.status(201).json({
      success: true,
      product: populatedProduct,
    });
  } catch (error) {
    console.error('Ошибка создания товара:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при создании товара' 
    });
  }
});

module.exports = router;