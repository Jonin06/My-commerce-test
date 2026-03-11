import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FaHome, FaHeart, FaShoppingCart, FaUser, FaPlus } from 'react-icons/fa';
import { NavContainer, NavItem, AddButton, Badge } from './BottomNav.styles';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { items: cartItems } = useSelector(state => state.cart);

  const navItems = [
    { icon: <FaHome />, label: 'Главная', path: '/' },
    { icon: <FaHeart />, label: 'Избранное', path: '/favorites' },
    { icon: <FaShoppingCart />, label: 'Корзина', path: '/cart', badge: cartItems.length },
    { icon: <FaUser />, label: 'Профиль', path: '/profile' },
  ];

  return (
    <NavContainer>
      {navItems.slice(0, 2).map((item) => (
        <NavItem
          key={item.path}
          $active={location.pathname === item.path}
          onClick={() => navigate(item.path)}
        >
          <div className="icon">
            {item.icon}
            {item.badge > 0 && <Badge>{item.badge}</Badge>}
          </div>
          <span>{item.label}</span>
        </NavItem>
      ))}

      <AddButton onClick={() => navigate('/add-product')}>
        <FaPlus />
      </AddButton>

      {navItems.slice(2).map((item) => (
        <NavItem
          key={item.path}
          $active={location.pathname === item.path}
          onClick={() => navigate(item.path)}
        >
          <div className="icon">
            {item.icon}
            {item.badge > 0 && <Badge>{item.badge}</Badge>}
          </div>
          <span>{item.label}</span>
        </NavItem>
      ))}
    </NavContainer>
  );
};

export default BottomNav;
