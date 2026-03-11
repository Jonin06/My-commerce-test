import styled from 'styled-components';

export const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 250px));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const CategoryCard = styled.div`
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;

  &:hover {
    transform: translateY(-4px);
  }

  &:active {
    transform: translateY(-2px);
  }

  .image {
    width: 100%;
    height: 180px;
    border: 2px solid #e5e5e5;
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.3s ease;
    
    @media (max-width: 768px) {
      height: 120px;
    }
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 70%;
      transition: transform 0.3s ease;
    }
  }

  &:hover .image {
    border-color: #00A046;
    box-shadow: 0 4px 12px rgba(0, 160, 70, 0.2);
    
    img {
      transform: scale(1.05);
    }
  }

  span {
    font-size: 13px;
    font-weight: 600;
    color: #2c2d2e;
    transition: color 0.3s ease;
  }

  &:hover span {
    color: #00A046;
  }
`;

export const ShowMoreButton = styled.button`
  display: block;
  margin: 30px auto 0;
  padding: 12px 32px;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  color: #00A046;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #e8f5ee;
    border-color: #00A046;
  }
`;
