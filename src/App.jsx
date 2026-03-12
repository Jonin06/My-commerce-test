import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import BottomNav from './components/BottomNav/BottomNav';
import HomePage from './pages/HomePage/HomePage';
import HomePageNew from './pages/HomePage/HomePageNew';
import CatalogPage from './pages/CatalogPage/CatalogPage';
import CategoriesPage from './pages/CategoriesPage/CategoriesPage';
import ProductPage from './pages/ProductPage/ProductPage';
import CartPage from './pages/CartPage/CartPage';
import CartPageNew from './pages/CartPage/CartPageNew';
import CheckoutPage from './pages/CheckoutPage/CheckoutPage';
import ProfilePage from './pages/ProfilePage/ProfilePage';
import FavoritesPage from './pages/FavoritesPage/FavoritesPage';
import FavoritesPageNew from './pages/FavoritesPage/FavoritesPageNew';
import NotificationsPage from './pages/NotificationsPage/NotificationsPage';
import AuthPage from './pages/AuthPage/AuthPage';
import AddProductPage from './pages/AddProductPage/AddProductPage';
import TestAuthPage from './pages/TestAuthPage';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePageNew />} />
          <Route path="/home-old" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPageNew />} />
          <Route path="/cart-old" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/favorites" element={<FavoritesPageNew />} />
          <Route path="/favorites-old" element={<FavoritesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/test-auth" element={<TestAuthPage />} />
        </Routes>
      </main>
      <BottomNav />
      <Footer />
    </div>
  );
}

export default App;
