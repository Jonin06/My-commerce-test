import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';
import { categories } from '../../utils/mockData';
import {
  Container,
  Header,
  Title,
  SearchBar,
  SearchInput,
  CategoriesList,
  CategoryCard,
  CategoryImage,
  CategoryName,
  CategoryCount
} from './CategoriesPage.styles';

const CategoriesPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // расширенный список категорий
  const allCategories = [
    ...categories,
    {
      id: 3,
      name: 'ЭЛЕКТРОНИКА',
      slug: 'electronics',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop',
      count: 156
    },
    {
      id: 4,
      name: 'ДОМ И ИНТЕРЬЕР',
      slug: 'home',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop',
      count: 89
    },
    {
      id: 5,
      name: 'КРАСОТА',
      slug: 'beauty',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop',
      count: 234
    },
    {
      id: 6,
      name: 'СПОРТ',
      slug: 'sport',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
      count: 67
    },
    {
      id: 7,
      name: 'АВТОТОВАРЫ',
      slug: 'auto',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=300&h=300&fit=crop',
      count: 45
    },
    {
      id: 8,
      name: 'КНИГИ',
      slug: 'books',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=300&fit=crop',
      count: 123
    }
  ];

  const filteredCategories = allCategories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCategoryClick = (categorySlug) => {
    navigate(`/catalog?category=${categorySlug}`);
  };

  return (
    <Container>
      <Header>
        <Title>КАТЕГОРИИ</Title>
      </Header>

      <SearchBar>
        <FaSearch size={20} />
        <SearchInput
          type="text"
          placeholder="ПОИСК КАТЕГОРИЙ"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </SearchBar>

      <CategoriesList>
        {filteredCategories.map((category, index) => (
          <CategoryCard
            key={category.id}
            as={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleCategoryClick(category.slug)}
          >
            <CategoryImage>
              <img 
                src={category.image} 
                alt={category.name}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/80x80?text=' + category.name.charAt(0);
                }}
              />
            </CategoryImage>
            
            <div>
              <CategoryName>{category.name}</CategoryName>
              <CategoryCount>{category.count || 0} товаров</CategoryCount>
            </div>
          </CategoryCard>
        ))}
      </CategoriesList>

      {filteredCategories.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: '80px 20px',
          color: '#666'
        }}>
          <h3>КАТЕГОРИИ НЕ НАЙДЕНЫ</h3>
          <p>Попробуйте изменить поисковый запрос</p>
        </div>
      )}
    </Container>
  );
};

export default CategoriesPage;