import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchProducts } from '../../store/slices/productsSlice';
import { addToCartUniversal } from '../../store/slices/cartSlice';
import { toggleFavoriteUniversal } from '../../store/slices/favoritesSlice';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import BannerSlider from './components/BannerSlider';
import {
  Container,
  Section,
  SectionTitle,
  ProductGrid,
  ProductCard,
  ProductImage,
  ProductBadge,
  FavoriteButton,
  ProductInfo,
  ProductName,
  ProductPrice,
  OldPrice,
  AddToCartButton,
  EmptyState
} from './HomePageNew.styles';

const HomePageNew = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector(state => state.products.items);
  const favorites = useSelector(state => state.favorites.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    dispatch(addToCartUniversal(product, 1));
  };

  const handleToggleFavorite = (product, e) => {
    e.stopPropagation();
    dispatch(toggleFavoriteUniversal(product));
  };

  const isFavorite = (productId) => {
    return favorites.some(item => item.id === productId || item.product?.id === productId);
  };

  return (
    <Container>
      <BannerSlider />

      <Section>
        <SectionTitle>ВСЕ ТОВАРЫ</SectionTitle>
        
        {products.length > 0 ? (
          <ProductGrid>
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                as={motion.div}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <ProductImage>
                  <img 
                    src={product.image || product.images?.[0] || 'https://via.placeholder.com/200'} 
                    alt={product.name}
                  />
                  
                  {product.discount && (
                    <ProductBadge>-{product.discount}%</ProductBadge>
                  )}
                  
                  {product.badge && (
                    <ProductBadge className="new">{product.badge}</ProductBadge>
                  )}

                  <FavoriteButton
                    $isFavorite={isFavorite(product.id)}
                    onClick={(e) => handleToggleFavorite(product, e)}
                  >
                    <FaHeart 
                      size={16} 
                      fill={isFavorite(product.id) ? '#000' : 'none'}
                    />
                  </FavoriteButton>
                </ProductImage>

                <ProductInfo>
                  <ProductName>{product.name}</ProductName>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ProductPrice>{product.price}₽</ProductPrice>
                    {product.oldPrice && (
                      <OldPrice>{product.oldPrice}₽</OldPrice>
                    )}
                  </div>

                  <AddToCartButton
                    onClick={(e) => handleAddToCart(product, e)}
                  >
                    <FaShoppingCart size={14} />
                    В КОРЗИНУ
                  </AddToCartButton>
                </ProductInfo>
              </ProductCard>
            ))}
          </ProductGrid>
        ) : (
          <EmptyState>
            <h2>ТОВАРЫ НЕ НАЙДЕНЫ</h2>
            <p>Станьте первым, кто добавит товар на платформу</p>
            <button onClick={() => navigate('/add-product')}>
              ДОБАВИТЬ ТОВАР
            </button>
          </EmptyState>
        )}
      </Section>
    </Container>
  );
};

export default HomePageNew;