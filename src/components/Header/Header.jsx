import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaHeart, FaShoppingCart } from 'react-icons/fa';
import { markAsRead, markAllAsRead } from '../../store/slices/notificationsSlice';
import AuthModal from '../AuthModal/AuthModal';
import { HeaderContainer, IconGroup, Badge, UserInfo, NotificationDropdown } from './Header.styles';

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authState = useSelector(state => state.auth);
  const user = authState.user;
  const isAuthenticated = authState.isAuthenticated;
  
  const cartState = useSelector(state => state.cart);
  const cartItems = cartState.items;
  
  const favoritesState = useSelector(state => state.favorites);
  const favoriteItems = favoritesState.items;
  
  const notificationsState = useSelector(state => state.notifications);
  const notifications = notificationsState.items;
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // считаем непрочитанные
  let unreadCount = 0;
  for(let i = 0; i < notifications.length; i++) {
    if(!notifications[i].read) {
      unreadCount = unreadCount + 1;
    }
  }

  React.useEffect(() => {
    if (user) {
      dispatch(require('../../store/slices/notificationsSlice').fetchNotifications(user.id));
    }
  }, [user, dispatch]);

  return (
    <>
      <HeaderContainer
        as={motion.header}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        {isAuthenticated ? (
          <UserInfo
            as={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/profile">
              <motion.div 
                className="avatar"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <img src="https://i.pravatar.cc/150?img=12" alt="User" />
              </motion.div>
              <div className="text">
                <motion.div 
                  className="greeting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Hi {user?.user_metadata?.name || user?.email?.split('@')[0] || 'David'}
                </motion.div>
                <motion.div 
                  className="welcome"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Good Morning
                </motion.div>
              </div>
            </Link>
          </UserInfo>
        ) : (
          <UserInfo
            as={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.button 
              className="login-btn"
              onClick={() => setShowAuthModal(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ВОЙТИ
            </motion.button>
          </UserInfo>
        )}

        <IconGroup
          as={motion.div}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div 
            className="icon-wrapper desktop-only" 
            onClick={function() {
              navigate('/favorites');
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{ cursor: 'pointer' }}
          >
            <FaHeart />
            <AnimatePresence>
              {favoriteItems.length > 0 && (
                <Badge
                  as={motion.div}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                >
                  {favoriteItems.length}
                </Badge>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div 
            className="icon-wrapper desktop-only" 
            onClick={function() {
              navigate('/cart');
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{ cursor: 'pointer' }}
          >
            <FaShoppingCart />
            <AnimatePresence>
              {cartItems.length > 0 && (
                <Badge
                  as={motion.div}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                >
                  {cartItems.length}
                </Badge>
              )}
            </AnimatePresence>
          </motion.div>
          
          <motion.div 
            className="icon-wrapper" 
            onClick={() => setShowNotifications(!showNotifications)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={unreadCount > 0 ? { rotate: [0, -15, 15, -15, 0] } : {}}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
            >
              <FaBell />
            </motion.div>
            <AnimatePresence>
              {unreadCount > 0 && (
                <Badge
                  as={motion.div}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 15 }}
                >
                  {unreadCount}
                </Badge>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {showNotifications && (
                <NotificationDropdown
                  as={motion.div}
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="header">
                    <h3>Уведомления</h3>
                    <motion.button 
                      onClick={() => dispatch(markAllAsRead())}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Прочитать все
                    </motion.button>
                  </div>
                  <div className="list">
                    <AnimatePresence>
                      {notifications.map((notif, index) => (
                        <motion.div
                          key={notif.id}
                          className={`item ${notif.read ? 'read' : ''}`}
                          onClick={() => dispatch(markAsRead(notif.id))}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ backgroundColor: "#f4f5f6", x: 5 }}
                        >
                          <p>{notif.message}</p>
                          <span>{new Date(notif.date).toLocaleDateString()}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </NotificationDropdown>
              )}
            </AnimatePresence>
          </motion.div>
        </IconGroup>
      </HeaderContainer>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </>
  );
};

export default Header;
