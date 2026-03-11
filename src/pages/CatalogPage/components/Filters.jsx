import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters } from '../../../store/slices/productsSlice';
import { categories } from '../../../utils/mockData';
import { FilterContainer, FilterSection, CheckboxGroup, RangeSlider, ResetButton, ApplyButton } from './Filters.styles';

const Filters = ({ onClose }) => {
  const dispatch = useDispatch();
  const filters = useSelector(state => state.products.filters);

  const handleCategoryChange = (slug) => {
    const newCategories = filters.category.includes(slug)
      ? filters.category.filter(c => c !== slug)
      : [...filters.category, slug];
    dispatch(setFilters({ category: newCategories }));
  };

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    dispatch(setFilters({ priceRange: [filters.priceRange[0], value] }));
  };

  const handleRatingChange = (rating) => {
    dispatch(setFilters({ rating }));
  };

  const resetFilters = () => {
    dispatch(setFilters({
      category: [],
      priceRange: [0, 100000],
      rating: 0,
      brands: [],
    }));
  };

  return (
    <FilterContainer>
      {!onClose && <h2>Фильтры</h2>}

      <FilterSection>
        <h3>Категория</h3>
        <CheckboxGroup>
          {categories.map(cat => (
            <label key={cat.id}>
              <input
                type="checkbox"
                checked={filters.category.includes(cat.slug)}
                onChange={() => handleCategoryChange(cat.slug)}
              />
              <span>{cat.name}</span>
            </label>
          ))}
        </CheckboxGroup>
      </FilterSection>

      <FilterSection>
        <h3>Цена</h3>
        <RangeSlider>
          <input
            type="range"
            min="0"
            max="100000"
            step="1000"
            value={filters.priceRange[1]}
            onChange={handlePriceChange}
          />
          <div className="values">
            <span>{filters.priceRange[0]}₽</span>
            <span>{filters.priceRange[1]}₽</span>
          </div>
        </RangeSlider>
      </FilterSection>

      <FilterSection>
        <h3>Рейтинг</h3>
        <CheckboxGroup>
          {[4, 3, 2, 1].map(rating => (
            <label key={rating}>
              <input
                type="radio"
                name="rating"
                checked={filters.rating === rating}
                onChange={() => handleRatingChange(rating)}
              />
              <span>От {rating}★ и выше</span>
            </label>
          ))}
        </CheckboxGroup>
      </FilterSection>

      <ResetButton onClick={resetFilters}>Сбросить фильтры</ResetButton>
      
      {onClose && (
        <ApplyButton onClick={onClose}>Применить</ApplyButton>
      )}
    </FilterContainer>
  );
};

export default Filters;
