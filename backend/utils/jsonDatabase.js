const fs = require('fs').promises;
const path = require('path');

const DB_PATH = path.join(__dirname, '../database/db.json');

class JSONDatabase {
  constructor() {
    this.data = null;
  }

  async init() {
    try {
      const fileContent = await fs.readFile(DB_PATH, 'utf8');
      this.data = JSON.parse(fileContent);
      console.log('✅ JSON Database инициализирована');
    } catch (error) {
      console.error('❌ Ошибка загрузки JSON Database:', error.message);
      this.data = { users: [], products: [], carts: [], favorites: [], notifications: [] };
    }
  }

  async save() {
    try {
      await fs.writeFile(DB_PATH, JSON.stringify(this.data, null, 2));
    } catch (error) {
      console.error('❌ Ошибка сохранения JSON Database:', error.message);
    }
  }

  // Users
  async findUser(query) {
    return this.data.users.find(user => {
      return Object.keys(query).every(key => user[key] === query[key]);
    });
  }

  async createUser(userData) {
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
    };
    this.data.users.push(newUser);
    await this.save();
    return newUser;
  }

  async updateUser(id, updateData) {
    const userIndex = this.data.users.findIndex(user => user.id === id);
    if (userIndex >= 0) {
      this.data.users[userIndex] = { ...this.data.users[userIndex], ...updateData };
      await this.save();
      return this.data.users[userIndex];
    }
    return null;
  }

  // Products
  async findProducts(query = {}) {
    let products = [...this.data.products];
    
    if (query.category) {
      const categories = Array.isArray(query.category) ? query.category : [query.category];
      products = products.filter(p => categories.includes(p.category));
    }
    
    if (query.minPrice) {
      products = products.filter(p => p.price >= Number(query.minPrice));
    }
    
    if (query.maxPrice) {
      products = products.filter(p => p.price <= Number(query.maxPrice));
    }
    
    if (query.rating) {
      products = products.filter(p => p.rating >= Number(query.rating));
    }
    
    if (query.search) {
      const searchLower = query.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }
    
    return products;
  }

  async findProductById(id) {
    return this.data.products.find(product => product.id === id || product._id === id);
  }

  async createProduct(productData) {
    const newProduct = {
      id: Date.now().toString(),
      _id: Date.now().toString(),
      ...productData,
      createdAt: new Date().toISOString(),
    };
    this.data.products.push(newProduct);
    await this.save();
    return newProduct;
  }

  // Cart
  async findCart(userId) {
    return this.data.carts.find(cart => cart.userId === userId);
  }

  async createCart(cartData) {
    const newCart = {
      id: Date.now().toString(),
      ...cartData,
      createdAt: new Date().toISOString(),
    };
    this.data.carts.push(newCart);
    await this.save();
    return newCart;
  }

  async updateCart(userId, cartData) {
    const cartIndex = this.data.carts.findIndex(cart => cart.userId === userId);
    if (cartIndex >= 0) {
      this.data.carts[cartIndex] = { ...this.data.carts[cartIndex], ...cartData };
      await this.save();
      return this.data.carts[cartIndex];
    }
    return null;
  }

  // Favorites
  async findFavorites(userId) {
    return this.data.favorites.filter(fav => fav.userId === userId);
  }

  async addFavorite(userId, productId) {
    const newFavorite = {
      id: Date.now().toString(),
      userId,
      productId,
      createdAt: new Date().toISOString(),
    };
    this.data.favorites.push(newFavorite);
    await this.save();
    return newFavorite;
  }

  async removeFavorite(userId, productId) {
    const index = this.data.favorites.findIndex(fav => 
      fav.userId === userId && fav.productId === productId
    );
    if (index >= 0) {
      this.data.favorites.splice(index, 1);
      await this.save();
      return true;
    }
    return false;
  }
}

module.exports = new JSONDatabase();