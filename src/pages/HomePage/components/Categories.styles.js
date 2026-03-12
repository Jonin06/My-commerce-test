import styled from 'styled-components';

export const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
`;

export const CategoryCard = styled.div`
  background: ${props => props.$bgColor || '#f8f9ff'};
  border-radius: 20px;
  padding: 24px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.02);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  }
  
  &:active {
    transform: translateY(-2px);
  }

  .image {
    width: 60px;
    height: 60px;
    margin: 0 auto 16px;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.6);
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  span {
    font-size: 14px;
    font-weight: 600;
    color: #1a1a1a;
    display: block;
    margin-bottom: 4px;
  }

  .count {
    font-size: 12px;
    color: #8e8e93;
    font-weight: 400;
  }
`;

export const ShowMoreButton = styled.button`
  width: 100%;
  background: #f8f9fa;
  color: #1a1a1a;
  border: 1px solid rgba(0, 0, 0, 0.05);
  padding: 16px;
  border-radius: 16px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    background: #e9ecef;
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  }
  
  &:active {
    transform: translateY(0);
  }
`;
