// Mock данные для работы без MongoDB
const mockUsers = [
  {
    _id: '507f1f77bcf86cd799439011',
    name: 'Demo User',
    email: 'demo@example.com',
    phone: '+7 999 123 45 67',
    createdAt: new Date(),
  }
];

const mockProducts = [
  {
    _id: '507f1f77bcf86cd799439012',
    name: 'Смартфон iPhone 15',
    description: 'Новейший смартфон от Apple',
    price: 89990,
    oldPrice: 99990,
    discount: 10,
    rating: 4.8,
    reviews: 156,
    image: 'https://via.placeholder.com/300x300?text=iPhone+15',
    category: 'Электроника',
    badge: 'Хит продаж',
    inStock: true,
    sellerId: '507f1f77bcf86cd799439011',
    createdAt: new Date(),
  },
  {
    _id: '507f1f77bcf86cd799439013',
    name: 'Ноутбук MacBook Air',
    description: 'Легкий и мощный ноутбук',
    price: 129990,
    rating: 4.9,
    reviews: 89,
    image: 'https://via.placeholder.com/300x300?text=MacBook+Air',
    category: 'Электроника',
    badge: 'Новинка',
    inStock: true,
    sellerId: '507f1f77bcf86cd799439011',
    createdAt: new Date(),
  }
];

const mockCart = [];
const mockFavorites = [];

module.exports = {
  mockUsers,
  mockProducts,
  mockCart,
  mockFavorites,
};