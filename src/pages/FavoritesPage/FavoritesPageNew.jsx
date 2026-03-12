import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { toggleFavoriteUniversal } from '../../store/slices/favoritesSlice';
import { addToCartUniversal } from '../../store/slices/cartSlice';
import {
  Container,
  Header,
  Title,
  ProductGrid,
  ProductCard,
  ProductImage,
  FavoriteButton,
  ProductInfo,
  ProductName,
  ProductPrice,
  StockStatus,
  AddToCartButton,
  EmptyState
} from './FavoritesPageNew.styles';

const FavoritesPageNew = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.items);

  const handleToggleFavorite = (product) => {
    dispatch(toggleFavoriteUniversal(product));
  };

  const handleAddToCart = (product) => {
    dispatch(addToCartUniversal(product, 1));
  };

  if (favorites.length === 0) {
    return (
      <Container>
        <Header>
          <Title>ИЗБРАННОЕ</Title>
        </Header>
        <EmptyState>
          <FaHeart size={48} />
          <h2>ИЗБРАННОЕ ПУСТО</h2>
          <p>Добавляйте товары в избранное для быстрого доступа</p>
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
        <Title>ИЗБРАННОЕ ({favorites.length})</Title>
      </Header>

      <ProductGrid>
        {favorites.map((item, index) => {
          const product = item.product || item;
          
          return (
            <ProductCard
              key={item.id}
              as={motion.div}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <ProductImage>
                <img 
                  src={product.image || 'https://via.placeholder.com/200'} 
                  alt={product.name}
                />
                <FavoriteButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleFavorite(product);
                  }}
                >
                  <FaHeart size={16} fill="#000" />
                </FavoriteButton>
              </ProductImage>

              <ProductInfo>
                <ProductName>{product.name}</ProductName>
                <ProductPrice>{product.price}₽</ProductPrice>
                
                <StockStatus $inStock={product.inStock !== false}>
                  {product.inStock !== false ? 'В НАЛИЧИИ' : 'НЕТ В НАЛИЧИИ'}
                </StockStatus>

                <AddToCartButton
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(product);
                  }}
                  disabled={product.inStock === false}
                >
                  <FaShoppingCart size={14} />
                  В КОРЗИНУ
                </AddToCartButton>
              </ProductInfo>
            </ProductCard>
          );
        })}
      </ProductGrid>
    </Container>
  );
};

export default FavoritesPageNew;