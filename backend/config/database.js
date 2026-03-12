const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('🔄 Попытка подключения к MongoDB...');
    console.log('URI:', process.env.MONGODB_URI ? 'Установлен' : 'НЕ УСТАНОВЛЕН');
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Таймаут 5 секунд
      socketTimeoutMS: 45000,
    });

    console.log(`✅ MongoDB подключена: ${conn.connection.host}`);
    console.log(`📊 База данных: ${conn.connection.name}`);
  } catch (error) {
    console.error('❌ Ошибка подключения к MongoDB:', error.message);
    
    // Дополнительная информация для диагностики
    if (error.message.includes('ENOTFOUND')) {
      console.log('🔍 Проблема с DNS или сетевым подключением');
      console.log('💡 Возможные решения:');
      console.log('   1. Проверьте интернет-соединение');
      console.log('   2. Убедитесь, что MongoDB Atlas кластер активен');
      console.log('   3. Проверьте правильность строки подключения');
      console.log('   4. Проверьте настройки файрвола');
    }
    
    console.log('⚠️  Сервер продолжит работу без MongoDB (только mock данные)');
    // Не завершаем процесс, позволяем серверу работать с mock данными
  }
};

module.exports = connectDB;