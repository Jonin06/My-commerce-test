import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaThLarge, FaList, FaFilter } from 'react-icons/fa';
import ProductCard from '../../components/ProductCard/ProductCard';
import Filters from './components/Filters';
import { setFilters, setSortBy } from '../../store/slices/productsSlice';
import { Container, Content, Sidebar, MainContent, Toolbar, ViewToggle, SortSelect, ProductsGrid, Pagination, FilterButton, FilterModal, FilterOverlay, FilterModalContent, FilterModalHeader, CloseButton } from './CatalogPage.styles';

const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.items);
  const filters = useSelector(state => state.products.filters);
  const sortBy = useSelector(state => state.products.sortBy);
  
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 12;

  useEffect(() => {
    dispatch(require('../../store/slices/productsSlice').fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      dispatch(setFilters({ category: [category] }));
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    if (showFilters) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showFilters]);

  const filteredProducts = products.filter(product => {
    if (filters.category.length > 0 && !filters.category.includes(product.category)) return false;
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) return false;
    if (filters.rating > 0 && parseFloat(product.rating) < filters.rating) return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating': return parseFloat(b.rating) - parseFloat(a.rating);
      case 'newest': return b.id - a.id;
      default: return 0;
    }
  });

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const displayedProducts = sortedProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <Container>
      <Content>
        <Sidebar>
          <Filters />
        </Sidebar>
        
        <MainContent>
          <Toolbar>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FilterButton onClick={() => setShowFilters(true)}>
                <FaFilter /> Фильтры
              </FilterButton>
              <span>Найдено товаров: {sortedProducts.length}</span>
            </div>
            
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <SortSelect value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
                <option value="popular">По популярности</option>
                <option value="price-asc">Цена: по возрастанию</option>
                <option value="price-desc">Цена: по убыванию</option>
                <option value="rating">По рейтингу</option>
                <option value="newest">Новинки</option>
              </SortSelect>
              
              <ViewToggle>
                <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')}>
                  <FaThLarge />
                </button>
                <button className={viewMode === 'list' ? 'active' : ''} onClick={() => setViewMode('list')}>
                  <FaList />
                </button>
              </ViewToggle>
            </div>
          </Toolbar>

          <ProductsGrid $viewMode={viewMode}>
            {displayedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>

          {totalPages > 1 && (
            <Pagination>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={currentPage === page ? 'active' : ''}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
            </Pagination>
          )}
        </MainContent>
      </Content>

      {showFilters && (
        <>
          <FilterOverlay onClick={() => setShowFilters(false)} $show={showFilters} />
          <FilterModal $show={showFilters}>
            <FilterModalContent>
              <FilterModalHeader>
                <h2>Фильтры</h2>
                <CloseButton onClick={() => setShowFilters(false)}>✕</CloseButton>
              </FilterModalHeader>
              <Filters onClose={() => setShowFilters(false)} />
            </FilterModalContent>
          </FilterModal>
        </>
      )}
    </Container>
  );
};

export default CatalogPage;
