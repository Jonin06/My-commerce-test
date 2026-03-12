const express = require('express');
const Favorite = require('../models/Favorite');
const auth = require('../middleware/auth');

const router = express.Router();

// Получение избранного пользователя
router.get('/', auth, async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user._id })
      .populate('productId')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      favorites,
    });
  } catch (error) {
    console.error('Ошибка получения избранного:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при получении избранного' 
    });
  }
});

// Переключение избранного
router.post('/toggle', auth, async (req, res) => {
  try {
    const { productId } = req.body;
    
    const existing = await Favorite.findOne({ 
      userId: req.user._id, 
      productId 
    });
    
    if (existing) {
      await Favorite.findByIdAndDelete(existing._id);
      res.json({
        success: true,
        action: 'removed',
      });
    } else {
      const favorite = new Favorite({ 
        userId: req.user._id, 
        productId 
      });
      await favorite.save();
      
      const populatedFavorite = await Favorite.findById(favorite._id)
        .populate('productId');
      
      res.json({
        success: true,
        action: 'added',
        favorite: populatedFavorite,
      });
    }
  } catch (error) {
    console.error('Ошибка переключения избранного:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Ошибка сервера при переключении избранного' 
    });
  }
});

module.exports = router;