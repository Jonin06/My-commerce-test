const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Название товара обязательно'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Описание товара обязательно'],
  },
  price: {
    type: Number,
    required: [true, 'Цена обязательна'],
    min: 0,
  },
  oldPrice: {
    type: Number,
    min: 0,
  },
  discount: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  reviews: {
    type: Number,
    default: 0,
    min: 0,
  },
  image: {
    type: String,
    required: [true, 'Изображение товара обязательно'],
  },
  images: [{
    type: String,
  }],
  category: {
    type: String,
    required: [true, 'Категория обязательна'],
  },
  badge: {
    type: String,
    enum: ['Новинка', 'Хит продаж', 'Скидка', null],
    default: null,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
});

// Индексы для поиска
ProductSchema.index({ name: 'text', description: 'text' });
ProductSchema.index({ category: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ rating: -1 });

module.exports = mongoose.model('Product', ProductSchema);