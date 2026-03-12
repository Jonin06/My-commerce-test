import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMinus, FaPlus, FaTrash } from 'react-icons/fa';
import { removeFromCartUniversal, updateCartQuantityUniversal } from '../../store/slices/cartSlice';
import {
  Container,
  Header,
  Title,
  ProductList,
  ProductCard,
  ProductImage,
  ProductInfo,
  ProductName,
  ProductPrice,
  QuantityControls,
  QuantityButton,
  Quantity,
  RemoveButton,
  Summary,
  SummaryRow,
  SummaryLabel,
  SummaryValue,
  TotalRow,
  CheckoutButton,
  EmptyState
} from './CartPageNew.styles';

const CartPageNew = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);

  // подсчет суммы
  let subtotal = 0;
  for(let i = 0; i < items.length; i++) {
    const item = items[i];
    const itemTotal = item.product.price * item.quantity;
    subtotal = subtotal + itemTotal;
  }
  
  const shipping = subtotal > 2000 ? 0 : 300;
  const total = subtotal + shipping;

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      const item = items.find(item => item.id === itemId);
      dispatch(removeFromCartUniversal(itemId, item?.product?.id || item?.product?._id));
    } else {
      const item = items.find(item => item.id === itemId);
      dispatch(updateCartQuantityUniversal(itemId, item?.product?.id || item?.product?._id, newQuantity));
    }
  };

  if (items.length === 0) {
    return (
      <Container>
        <Header>
          <Title>КОРЗИНА</Title>
        </Header>
        <EmptyState>
          <h2>КОРЗИНА ПУСТА</h2>
          <p>Добавьте товары для оформления заказа</p>
          <button onClick={() => navigate('/')}>
            ПЕРЕЙТИ К ПОКУПКАМ
          </button>
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>КОРЗИНА</Title>
      </Header>

      <ProductList>
        {items.map((item, index) => (
          <ProductCard
            key={item.id}
            as={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ProductImage>
              <img 
                src={item.product.image || 'https://via.placeholder.com/80'} 
                alt={item.product.name}
              />
            </ProductImage>

            <ProductInfo>
              <ProductName>{item.product.name}</ProductName>
              <ProductPrice>{item.product.price}₽</ProductPrice>
              
              {subtotal > 2000 && (
                <div className="free-shipping">БЕСПЛАТНАЯ ДОСТАВКА</div>
              )}
            </ProductInfo>

            <QuantityControls>
              <QuantityButton 
                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
              >
                <FaMinus size={12} />
              </QuantityButton>
              <Quantity>{item.quantity}</Quantity>
              <QuantityButton 
                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
              >
                <FaPlus size={12} />
              </QuantityButton>
            </QuantityControls>

            <RemoveButton 
              onClick={() => {
                dispatch(removeFromCartUniversal(item.id, item?.product?.id || item?.product?._id));
              }}
            >
              <FaTrash size={14} />
            </RemoveButton>
          </ProductCard>
        ))}
      </ProductList>

      <Summary>
        <SummaryRow>
          <SummaryLabel>ТОВАРЫ ({items.length})</SummaryLabel>
          <SummaryValue>{subtotal}₽</SummaryValue>
        </SummaryRow>
        
        <SummaryRow>
          <SummaryLabel>ДОСТАВКА</SummaryLabel>
          <SummaryValue>
            {shipping === 0 ? 'БЕСПЛАТНО' : `${shipping}₽`}
          </SummaryValue>
        </SummaryRow>
        
        <TotalRow>
          <SummaryLabel>ИТОГО</SummaryLabel>
          <SummaryValue>{total}₽</SummaryValue>
        </TotalRow>
      </Summary>

      <CheckoutButton
        as={motion.button}
        onClick={() => navigate('/checkout')}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        ОФОРМИТЬ ЗАКАЗ
      </CheckoutButton>
    </Container>
  );
};

export default CartPageNew;