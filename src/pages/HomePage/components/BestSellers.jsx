import React from 'react';
import { useNavigate } from 'react-router-dom';
import { sellers } from '../../../utils/mockData';
import { Section, SectionHeader } from '../HomePage.styles';
import { SellersGrid, SellerCard } from './BestSellers.styles';

const BestSellers = () => {
  const navigate = useNavigate();

  return (
    <Section>
      <SectionHeader>
        <h2>Лучшие продавцы</h2>
      </SectionHeader>
      <SellersGrid>
        {sellers.map(seller => {
          const IconComponent = seller.icon;
          return (
            <SellerCard key={seller.id} onClick={() => navigate(`/seller/${seller.id}`)}>
              <div className="logo">
                <IconComponent />
              </div>
              <h3>{seller.name}</h3>
              <div className="rating">⭐ {seller.rating}</div>
              <p>{seller.products} товаров</p>
              <button>Перейти в магазин</button>
            </SellerCard>
          );
        })}
      </SellersGrid>
    </Section>
  );
};

export default BestSellers;
