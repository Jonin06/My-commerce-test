import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories } from '../../../utils/mockData';
import { Section, SectionHeader } from '../HomePage.styles';
import { CategoriesGrid, CategoryCard, ShowMoreButton } from './Categories.styles';

const Categories = () => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  
  const visibleCategories = showAll ? categories : categories.slice(0, 6);

  return (
    <Section>
      <SectionHeader>
        <h2>Категории</h2>
      </SectionHeader>
      <CategoriesGrid>
        {visibleCategories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <CategoryCard onClick={() => navigate(`/catalog?category=${category.slug}`)}>
              <div className="image">
                <img src={category.image} alt={category.name} />
              </div>
            </CategoryCard>
          </motion.div>
        ))}
      </CategoriesGrid>
      
      {categories.length > 6 && (
        <ShowMoreButton
          as={motion.button}
          onClick={() => setShowAll(!showAll)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {showAll ? 'Скрыть' : `Показать еще ${categories.length - 6}`}
        </ShowMoreButton>
      )}
    </Section>
  );
};

export default Categories;
