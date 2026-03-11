import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FaStar, FaHeart, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { addToRecentlyViewed } from '../../store/slices/productsSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleFavorite } from '../../store/slices/favoritesSlice';
import Gallery from './components/Gallery';
import Tabs from './components/Tabs';
import RelatedProducts from './components/RelatedProducts';
import { Container, Content, Info, Title, Rating, Price, QuantitySelector, Actions, DeliveryInfo, BackButton } from './ProductPage.styles';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);
  const favorites = useSelector(state => state.favorites.items);
  const { user } = useSelector(state => state.auth);
  
  // находим продукт по id
  const productId = parseInt(id);
  let product = null;
  for(let i = 0; i < products.length; i++) {
    if(products[i].id === productId) {
      product = products[i];
      break;
    }
  }
  
  const [quantity, setQuantity] = useState(1);

  // проверяем избранное
  let isFavorite = false;
  if(product) {
    for(let i = 0; i < favorites.length; i++) {
      const fav = favorites[i];
      if(fav.id === product.id) {
        isFavorite = true;
        break;
      }
      if(fav.product_id === product.id) {
        isFavorite = true;
        break;
      }
      if(fav.product && fav.product.id === product.id) {
        isFavorite = true;
        break;
      }
    }
  }

  useEffect(() => {
    if (product) {
      dispatch(addToRecentlyViewed(product));
    }
  }, [product, dispatch]);

  if (!product) {
    return (
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ textAlign: 'center', padding: '100px 20px' }}
        >
          <h2>Товар не найден</h2>
          <motion.button
            onClick={() => navigate('/')}
            style={{
              marginTop: '20px',
              background: '#00A046',
              color: 'white',
              padding: '12px 32px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '15px',
              fontWeight: '600',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            На главную
          </motion.button>
        </motion.div>
      </Container>
    );
  }

  const handleAddToCart = () => {
    const cartData = {
      product: product,
      quantity: quantity
    };
    dispatch(addToCart(cartData));
  };

  const handleToggleFavorite = () => {
    const favoriteData = {
      product: product
    };
    dispatch(toggleFavorite(favoriteData));
  };

  // получаем изображения
  let images = [];
  if(product.images) {
    images = product.images;
  } else {
    images = [product.image];
  }

  return (
    <Container
      as={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <BackButton
        as={motion.button}
        onClick={() => navigate(-1)}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: -5 }}
        whileTap={{ scale: 0.95 }}
      >
        <FaArrowLeft /> Назад
      </BackButton>

      <Content>
        <Gallery images={images} />
        
        <Info
          as={motion.div}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Title>{product.name}</Title>
          
          <Rating>
            <FaStar color="#ffc107" />
            <span>{product.rating || '0.0'}</span>
            <span className="reviews">({product.reviews || 0} отзывов)</span>
          </Rating>

          <Price>
            {product.oldPrice && <span className="old">{product.oldPrice}₽</span>}
            <span className="current">{product.price}₽</span>
            {product.discount && <span className="discount">-{product.discount}%</span>}
          </Price>

          <p style={{ lineHeight: '1.7', color: '#2c2d2e', marginBottom: '20px', fontSize: '15px' }}>
            {product.description || 'Описание товара'}
          </p>

          <QuantitySelector>
            <label>Количество:</label>
            <div className="controls">
              <motion.button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                −
              </motion.button>
              <span>{quantity}</span>
              <motion.button 
                onClick={() => setQuantity(quantity + 1)} 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                +
              </motion.button>
            </div>
          </QuantitySelector>

          <Actions>
            <motion.button 
              className="cart" 
              onClick={handleAddToCart}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaShoppingCart /> В корзину
            </motion.button>
            <motion.button 
              className="favorite" 
              onClick={handleToggleFavorite}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={isFavorite ? { 
                borderColor: '#ff4757',
                backgroundColor: '#fff5f5'
              } : {
                borderColor: '#e5e5e5',
                backgroundColor: 'white'
              }}
            >
              <motion.div
                animate={isFavorite ? { scale: [1, 1.3, 1] } : {}}
                transition={{ duration: 0.3 }}
              >
                <FaHeart color={isFavorite ? '#ff4757' : '#9ca3af'} />
              </motion.div>
            </motion.button>
          </Actions>

          <DeliveryInfo>
            <h4>🚚 Доставка</h4>
            <p>Бесплатная доставка от 2000₽</p>
            <p>Доставка курьером: 1-3 дня</p>
          </DeliveryInfo>
        </Info>
      </Content>

      <Tabs product={product} />
      <RelatedProducts currentProductId={product.id} category={product.category} />
    </Container>
  );
};

export default ProductPage;
