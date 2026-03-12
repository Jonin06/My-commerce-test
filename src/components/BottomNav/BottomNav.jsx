import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FaHome, FaHeart, FaShoppingCart, FaUser, FaPlus } from 'react-icons/fa';
import { NavContainer, NavItem, AddButton, Badge } from './BottomNav.styles';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const cartItems = useSelector(state => state.cart.items);
  const favoriteItems = useSelector(state => state.favorites.items);

  const navItems = [
    { icon: <FaHome />, label: 'Главная', path: '/' },
    { icon: <FaHeart />, label: 'Избранное', path: '/favorites', badge: favoriteItems.length },
    { icon: <FaShoppingCart />, label: 'Корзина', path: '/cart', badge: cartItems.length },
    { icon: <FaUser />, label: 'Профиль', path: '/profile' },
  ];

  return (
    <NavContainer
      as={motion.nav}
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      {navItems.slice(0, 2).map((item) => (
        <NavItem
          key={item.path}
          as={motion.div}
          $active={location.pathname === item.path}
          onClick={() => navigate(item.path)}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="icon">
            {item.icon}
            {item.badge > 0 && (
              <Badge
                as={motion.span}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                {item.badge}
              </Badge>
            )}
          </div>
          <span>{item.label}</span>
        </NavItem>
      ))}

      <AddButton
        as={motion.button}
        onClick={() => navigate('/add-product')}
        whileHover={{ y: -4, scale: 1.05 }}
        whileTap={{ y: -2, scale: 1.02 }}
      >
        <FaPlus />
      </AddButton>

      {navItems.slice(2).map((item) => (
        <NavItem
          key={item.path}
          as={motion.div}
          $active={location.pathname === item.path}
          onClick={() => navigate(item.path)}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="icon">
            {item.icon}
            {item.badge > 0 && (
              <Badge
                as={motion.span}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500 }}
              >
                {item.badge}
              </Badge>
            )}
          </div>
          <span>{item.label}</span>
        </NavItem>
      ))}
    </NavContainer>
  );
};

export default BottomNav;
