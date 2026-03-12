import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrash, FaShoppingCart } from 'react-icons/fa';
import { removeFromCartUniversal, updateCartQuantityUniversal, applyPromoCode } from '../../store/slices/cartSlice';
import { Container, Content, CartItems, CartItem, Summary, PromoCode, EmptyCart } from './CartPage.styles';

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, promoCode, discount } = useSelector(state => state.cart);
  const [promoInput, setPromoInput] = useState('');

  // Подсчет суммы
  let subtotal = 0;
  for(let i = 0; i < items.length; i++) {
    subtotal = subtotal + (items[i].product.price * items[i].quantity);
  }
  
  const discountAmount = (subtotal * discount) / 100;
  let shipping = 0;
  if(subtotal > 2000) {
    shipping = 0;
  } else {
    shipping = 300;
  }
  const total = subtotal - discountAmount + shipping;

  const handleApplyPromo = () => {
    if (promoInput === 'SAVE10') {
      dispatch(applyPromoCode({ code: promoInput, discount: 10 }));
    } else if (promoInput === 'SAVE20') {
      dispatch(applyPromoCode({ code: promoInput, discount: 20 }));
    } else {
      alert('Неверный промокод');
    }
  };

  if (items.length === 0) {
    return (
      <Container>
        <EmptyCart
          as={motion.div}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <FaShoppingCart />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Корзина пуста
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Добавьте товары, чтобы сделать заказ
          </motion.p>
          <motion.button 
            onClick={() => navigate('/')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Перейти на главную
          </motion.button>
        </EmptyCart>
      </Container>
    );
  }

  return (
    <Container>
      <motion.h1
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        Корзина
      </motion.h1>
      <Content>
        <CartItems>
          <AnimatePresence mode="popLayout">
            {items.map((item, index) => {
              const itemTotal = item.product.price * item.quantity;
              return (
              <CartItem
                key={item.id}
                as={motion.div}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                layout
              >
                <motion.img 
                  src={item.product.image || 'https://via.placeholder.com/80'} 
                  alt={item.product.name}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                
                <div className="info">
                  <h3>{item.product.name}</h3>
                  <p className="price">{item.product.price}₽ за шт.</p>
                  
                  <div className="mobile-controls">
                    <div className="quantity">
                      <motion.button 
                        onClick={() => {
                          const newQty = Math.max(1, item.quantity - 1);
                          dispatch(updateCartQuantityUniversal(item.id, item.product?.id || item.product?._id, newQty));
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        −
                      </motion.button>
                      <motion.span
                        key={item.quantity}
                        initial={{ scale: 1.3, color: "#00A046" }}
                        animate={{ scale: 1, color: "#2c2d2e" }}
                        transition={{ duration: 0.3 }}
                      >
                        {item.quantity}
                      </motion.span>
                      <motion.button 
                        onClick={() => {
                          const newQty = item.quantity + 1;
                          dispatch(updateCartQuantityUniversal(item.id, item.product?.id || item.product?._id, newQty));
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        +
                      </motion.button>
                    </div>
                    <motion.div 
                      className="total"
                      key={itemTotal}
                      initial={{ scale: 1.2, color: "#00A046" }}
                      animate={{ scale: 1, color: "#2c2d2e" }}
                    >
                      {itemTotal}₽
                    </motion.div>
                    <motion.button 
                      className="remove" 
                      onClick={() => dispatch(removeFromCartUniversal(item.id, item.product?.id || item.product?._id))}
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaTrash />
                    </motion.button>
                  </div>
                </div>

                <div className="desktop-controls">
                  <div className="quantity">
                    <motion.button 
                      onClick={() => {
                        const newQty = Math.max(1, item.quantity - 1);
                        dispatch(updateCartQuantityUniversal(item.id, item.product?.id || item.product?._id, newQty));
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      −
                    </motion.button>
                    <motion.span
                      key={item.quantity}
                      initial={{ scale: 1.3, color: "#00A046" }}
                      animate={{ scale: 1, color: "#2c2d2e" }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.quantity}
                    </motion.span>
                    <motion.button 
                      onClick={() => {
                        const newQty = item.quantity + 1;
                        dispatch(updateCartQuantityUniversal(item.id, item.product?.id || item.product?._id, newQty));
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      +
                    </motion.button>
                  </div>
                  <motion.div 
                    className="total"
                    key={itemTotal}
                    initial={{ scale: 1.2, color: "#00A046" }}
                    animate={{ scale: 1, color: "#2c2d2e" }}
                  >
                    {itemTotal}₽
                  </motion.div>
                  <motion.button 
                    className="remove" 
                    onClick={() => dispatch(removeFromCartUniversal(item.id, item.product?.id || item.product?._id))}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaTrash />
                  </motion.button>
                </div>
              </CartItem>
            )})}
          </AnimatePresence>
        </CartItems>

        <Summary
          as={motion.div}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2>Итого</h2>
          
          <PromoCode>
            <motion.input
              type="text"
              placeholder="Промокод"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              whileFocus={{ scale: 1.02 }}
            />
            <motion.button 
              onClick={handleApplyPromo}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Применить
            </motion.button>
          </PromoCode>

          <AnimatePresence>
            {promoCode && (
              <motion.div 
                className="promo-applied"
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: "auto", marginBottom: 16 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3 }}
              >
                ✓ Промокод {promoCode} применен
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div 
            className="line"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span>Подитог:</span>
            <span>{subtotal}₽</span>
          </motion.div>
          
          <AnimatePresence>
            {discount > 0 && (
              <motion.div 
                className="line discount"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <span>Скидка ({discount}%):</span>
                <span>−{discountAmount}₽</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          <motion.div 
            className="line"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <span>Доставка:</span>
            <span>{shipping === 0 ? 'Бесплатно' : `${shipping}₽`}</span>
          </motion.div>
          
          <motion.div 
            className="line total"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <span>Общая сумма:</span>
            <motion.span
              key={total}
              initial={{ scale: 1.2, color: "#00A046" }}
              animate={{ scale: 1, color: "#2c2d2e" }}
            >
              {total}₽
            </motion.span>
          </motion.div>

          <motion.button 
            className="checkout" 
            onClick={() => navigate('/checkout')}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Оформить заказ
          </motion.button>
        </Summary>
      </Content>
    </Container>
  );
};

export default CartPage;
