import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FaHeart, FaStar, FaShoppingCart } from 'react-icons/fa';
import { addToCart } from '../../store/slices/cartSlice';
import { toggleFavorite } from '../../store/slices/favoritesSlice';
import { Card, ImageWrapper, Badge, FavoriteIcon, Info, Rating, Price } from './ProductCard.styles';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const favorites = useSelector(state => state.favorites.items);
  
  // проверка продукта
  if (!product) {
    return null;
  }
  
  // проверяем в избранном ли
  let isFavorite = false;
  for(let i = 0; i < favorites.length; i++) {
    if(favorites[i].id === product.id) {
      isFavorite = true;
      break;
    }
  }

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const cartPayload = {
      product: product,
      quantity: 1
    };
    dispatch(addToCart(cartPayload));
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    const favoritePayload = {
      product: product
    };
    dispatch(toggleFavorite(favoritePayload));
  };

  return (
    <Card
      as={motion.div}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <ImageWrapper>
        <img src={product.image || 'https://via.placeholder.com/300x300?text=No+Image'} alt={product.name || 'Product'} loading="lazy" />
        {product.discount && <Badge className="discount">-{product.discount}%</Badge>}
        {product.badge && <Badge className="badge">{product.badge}</Badge>}
        <FavoriteIcon
          as={motion.div}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleToggleFavorite}
          $isFavorite={isFavorite}
        >
          <motion.div
            animate={isFavorite ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.3 }}
          >
            <FaHeart />
          </motion.div>
        </FavoriteIcon>
      </ImageWrapper>

      <Info>
        <h3>{product.name || 'Товар'}</h3>
        <Rating>
          <FaStar color="#ffc107" />
          <span>{product.rating || '0.0'}</span>
          <span className="reviews">({product.reviews || 0})</span>
        </Rating>
        <Price>
          {product.oldPrice && <span className="old">{product.oldPrice}₽</span>}
          <span className="current">{product.price || 0}₽</span>
        </Price>
        <motion.button
          className="cart-btn"
          onClick={handleAddToCart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FaShoppingCart /> В корзину
        </motion.button>
      </Info>
    </Card>
  );
};

export default ProductCard;
