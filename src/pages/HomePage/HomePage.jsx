import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { fetchProducts } from '../../store/slices/productsSlice';
import BannerSlider from './components/BannerSlider';
import Categories from './components/Categories';
import PersonalRecommendations from './components/PersonalRecommendations';
import { Container, EmptyState } from './HomePage.styles';

const HomePage = () => {
  const dispatch = useDispatch();
  const productsState = useSelector(state => state.products);
  const products = productsState.items;

  useEffect(function() {
    dispatch(fetchProducts());
  }, [dispatch]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <Container
      as={motion.div}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <BannerSlider />
      </motion.div>
      <motion.div variants={itemVariants}>
        <Categories />
      </motion.div>
      
      {products.length > 0 ? (
        <motion.div variants={itemVariants}>
          <PersonalRecommendations />
        </motion.div>
      ) : null}
      
      {products.length === 0 ? (
        <motion.div variants={itemVariants}>
          <EmptyState>
            <div className="icon">📦</div>
            <h2>Пока нет товаров</h2>
            <p>Станьте первым, кто добавит товар на платформу</p>
          </EmptyState>
        </motion.div>
      ) : null}
    </Container>
  );
};

export default HomePage;
