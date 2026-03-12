import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories } from '../../../utils/mockData';
import { CategoriesGrid, CategoryCard, ShowMoreButton } from './Categories.styles';

const Categories = () => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  
  // пастельные цвета для категорий
  const pastelColors = [
    '#f8f9ff', // светло-синий
    '#fff8f8', // светло-розовый
    '#f8fff8', // светло-зеленый
    '#fffaf8', // светло-оранжевый
    '#f8f8ff', // светло-фиолетовый
    '#fff8fa', // светло-красный
  ];
  
  const visibleCategories = showAll ? categories : categories.slice(0, 6);
  const remainingCount = categories.length - 6;

  const handleCategoryClick = (categorySlug) => {
    navigate(`/catalog?category=${categorySlug}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ margin: '32px 0' }}
    >
      <motion.h2
        style={{ 
          fontSize: '22px', 
          fontWeight: '700', 
          color: '#1a1a1a', 
          marginBottom: '20px',
          letterSpacing: '-0.02em'
        }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        Категории
      </motion.h2>
      
      <CategoriesGrid>
        {visibleCategories.map((category, index) => (
          <CategoryCard
            key={category.id}
            as={motion.div}
            $bgColor={pastelColors[index % pastelColors.length]}
            onClick={() => handleCategoryClick(category.slug)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="image">
              <img src={category.image} alt={category.name} />
            </div>
            <span>{category.name}</span>
            <div className="count">{category.count || 0} товаров</div>
          </CategoryCard>
        ))}
      </CategoriesGrid>

      {!showAll && remainingCount > 0 && (
        <ShowMoreButton
          as={motion.button}
          onClick={() => setShowAll(true)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          Показать еще {remainingCount}
        </ShowMoreButton>
      )}
    </motion.div>
  );
};

export default Categories;
