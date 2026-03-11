import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { Container, Grid } from './FavoritesPage.styles';

const FavoritesPage = () => {
  const navigate = useNavigate();
  const authState = useSelector(state => state.auth);
  const user = authState.user;
  
  const favoritesState = useSelector(state => state.favorites);
  const favorites = favoritesState.items;

  // проверяем есть ли избранное
  let favoritesCount = favorites.length;
  
  if (favoritesCount === 0) {
    return (
      <Container>
        <div style={{ textAlign: 'center', padding: '100px 20px' }}>
          <h2>Избранное пусто</h2>
          <p style={{ margin: '20px 0', color: '#666' }}>Добавьте товары в избранное</p>
          <button
            onClick={function() {
              navigate('/catalog');
            }}
            style={{
              background: '#00A046',
              color: 'white',
              padding: '12px 40px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
            }}
          >
            Перейти в каталог
          </button>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <h1>Избранное ({favoritesCount})</h1>
      <Grid>
        {favorites.map(function(item) {
          // получаем продукт
          let productData = item.product;
          if(!productData) {
            productData = item;
          }
          
          return (
            <ProductCard key={item.id} product={productData} />
          );
        })}
      </Grid>
    </Container>
  );
};

export default FavoritesPage;
