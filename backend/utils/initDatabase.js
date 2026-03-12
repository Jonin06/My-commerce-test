const User = require('../models/User');
const Product = require('../models/Product');
const bcrypt = require('bcryptjs');

const initDatabase = async () => {
  try {
    console.log('🔄 Проверяем наличие данных в базе...');
    
    // Проверяем есть ли пользователи
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('👤 Создаем тестового пользователя...');
      
      const testUser = new User({
        name: 'Demo User',
        email: 'demo@example.com',
        phone: '+7 999 123 45 67',
        password: 'password123', // будет автоматически захеширован
      });
      
      await testUser.save();
      console.log('✅ Тестовый пользователь создан');
    }
    
    // Проверяем есть ли товары
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('📦 Создаем тестовые товары...');
      
      const testUser = await User.findOne({ email: 'demo@example.com' });
      
      const testProducts = [
        {
          name: 'iPhone 15 Pro',
          description: 'Новейший смартфон Apple с титановым корпусом и процессором A17 Pro',
          price: 129990,
          oldPrice: 139990,
          discount: 7,
          rating: 4.9,
          reviews: 234,
          image: 'https://via.placeholder.com/400x400?text=iPhone+15+Pro',
          images: [
            'https://via.placeholder.com/400x400?text=iPhone+15+Pro+1',
            'https://via.placeholder.com/400x400?text=iPhone+15+Pro+2'
          ],
          category: 'Смартфоны',
          badge: 'Новинка',
          inStock: true,
          sellerId: testUser._id,
        },
        {
          name: 'MacBook Air M3',
          description: 'Ультратонкий ноутбук с процессором M3 и 13-дюймовым дисплеем',
          price: 149990,
          rating: 4.8,
          reviews: 156,
          image: 'https://via.placeholder.com/400x400?text=MacBook+Air+M3',
          images: [
            'https://via.placeholder.com/400x400?text=MacBook+Air+1',
            'https://via.placeholder.com/400x400?text=MacBook+Air+2'
          ],
          category: 'Ноутбуки',
          badge: 'Хит продаж',
          inStock: true,
          sellerId: testUser._id,
        },
        {
          name: 'AirPods Pro 2',
          description: 'Беспроводные наушники с активным шумоподавлением и пространственным звуком',
          price: 24990,
          oldPrice: 29990,
          discount: 17,
          rating: 4.7,
          reviews: 89,
          image: 'https://via.placeholder.com/400x400?text=AirPods+Pro+2',
          category: 'Наушники',
          badge: 'Скидка',
          inStock: true,
          sellerId: testUser._id,
        },
        {
          name: 'Samsung Galaxy S24',
          description: 'Флагманский смартфон Samsung с AI функциями и камерой 200MP',
          price: 89990,
          rating: 4.6,
          reviews: 178,
          image: 'https://via.placeholder.com/400x400?text=Galaxy+S24',
          category: 'Смартфоны',
          inStock: true,
          sellerId: testUser._id,
        },
        {
          name: 'iPad Pro 12.9"',
          description: 'Профессиональный планшет с процессором M2 и дисплеем Liquid Retina XDR',
          price: 119990,
          oldPrice: 129990,
          discount: 8,
          rating: 4.8,
          reviews: 92,
          image: 'https://via.placeholder.com/400x400?text=iPad+Pro',
          category: 'Планшеты',
          badge: 'Новинка',
          inStock: true,
          sellerId: testUser._id,
        },
        {
          name: 'Apple Watch Series 9',
          description: 'Умные часы с новым процессором S9 и функцией Double Tap',
          price: 44990,
          rating: 4.5,
          reviews: 67,
          image: 'https://via.placeholder.com/400x400?text=Apple+Watch+S9',
          category: 'Умные часы',
          inStock: true,
          sellerId: testUser._id,
        }
      ];
      
      await Product.insertMany(testProducts);
      console.log('✅ Тестовые товары созданы');
    }
    
    console.log('🎉 База данных готова к работе!');
    
  } catch (error) {
    console.error('❌ Ошибка инициализации базы данных:', error.message);
  }
};

module.exports = initDatabase;