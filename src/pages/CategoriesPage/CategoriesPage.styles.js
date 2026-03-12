import styled from 'styled-components';

export const Container = styled.div`
  background: white;
  min-height: 100vh;
  padding: 20px;
`;

export const Header = styled.div`
  margin-bottom: 32px;
`;

export const Title = styled.h1`
  font-size: 28px;
  font-weight: 800;
  color: #1a1a1a;
  letter-spacing: -0.02em;
  margin: 0;
`;

export const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: #f8f9fa;
  border: 1px solid rgba(0, 0, 0, 0.05);
  padding: 16px 20px;
  margin-bottom: 32px;
  gap: 12px;
  border-radius: 16px;
  
  svg {
    color: #00d084;
    flex-shrink: 0;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  font-size: 16px;
  font-weight: 600;
  color: #1a1a1a;
  outline: none;
  
  &::placeholder {
    color: #8e8e93;
    opacity: 0.7;
  }
`;

export const CategoriesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
`;

export const CategoryCard = styled.div`
  display: flex;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  gap: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 12px;
  
  &:hover {
    background: #f8f9fa;
    transform: translateX(4px);
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

export const CategoryImage = styled.div`
  width: 60px;
  height: 60px;
  background: #f8f9fa;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 12px;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const CategoryName = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 4px 0;
  letter-spacing: -0.01em;
`;

export const CategoryCount = styled.p`
  font-size: 14px;
  color: #8e8e93;
  margin: 0;
  font-weight: 500;
`;