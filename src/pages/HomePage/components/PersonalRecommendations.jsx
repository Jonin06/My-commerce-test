import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import ProductCard from '../../../components/ProductCard/ProductCard';
import { Section, SectionHeader, Grid } from '../HomePage.styles';

const PersonalRecommendations = () => {
  const products = useSelector(state => state.products.items);
  const [visibleCount, setVisibleCount] = useState(8);
  
  // Показываем все товары
  const displayProducts = products;

  return (
    <Section>
      <SectionHeader>
        <h2>Все товары</h2>
      </SectionHeader>
      <Grid>
        {displayProducts.slice(0, visibleCount).map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </Grid>
      {visibleCount < displayProducts.length && (
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <motion.button
            onClick={() => setVisibleCount(prev => prev + 8)}
            style={{
              background: '#00A046',
              color: 'white',
              padding: '14px 40px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              border: 'none',
            }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Показать ещё
          </motion.button>
        </div>
      )}
    </Section>
  );
};

export default PersonalRecommendations;
