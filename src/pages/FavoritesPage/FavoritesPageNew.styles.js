import styled from 'styled-components';

export const Container = styled.div`
  background: white;
  min-height: 100vh;
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`;

export const Header = styled.div`
  margin-bottom: 50px;
  text-align: center;
`;

export const Title = styled.h1`
  font-size: 32px;
  font-weight: 300;
  color: #2c2c2c;
  letter-spacing: -0.5px;
  margin: 0;
  text-transform: uppercase;
`;

export const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 50px;
  }
  
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
    gap: 60px;
  }
`;

export const ProductCard = styled.div`
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
  }
`;

export const ProductImage = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  background: #fafafa;
  margin-bottom: 20px;
  border: 1px solid rgba(44, 44, 44, 0.05);
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }
  
  &:hover img {
    transform: scale(1.02);
  }
`;

export const FavoriteButton = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(44, 44, 44, 0.1);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: white;
    transform: scale(1.05);
    box-shadow: 0 4px 20px rgba(44, 44, 44, 0.1);
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ProductName = styled.h3`
  font-size: 16px;
  font-weight: 400;
  color: #2c2c2c;
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const ProductPrice = styled.div`
  font-size: 18px;
  font-weight: 500;
  color: #2c2c2c;
`;

export const StockStatus = styled.div`
  font-size: 10px;
  font-weight: 500;
  color: ${props => props.$inStock ? '#666' : '#999'};
  letter-spacing: 0.5px;
  text-transform: uppercase;
  opacity: 0.8;
`;

export const AddToCartButton = styled.button`
  background: ${props => props.disabled ? '#f5f5f5' : 'transparent'};
  border: 1px solid ${props => props.disabled ? '#ddd' : 'rgba(44, 44, 44, 0.2)'};
  color: ${props => props.disabled ? '#999' : '#2c2c2c'};
  padding: 12px 16px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.5px;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s ease;
  border-radius: 0;
  text-transform: uppercase;
  
  &:hover:not(:disabled) {
    background: #2c2c2c;
    color: white;
    border-color: #2c2c2c;
  }
  
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 100px 20px;
  
  svg {
    color: #ccc;
    margin-bottom: 30px;
  }
  
  h2 {
    font-size: 28px;
    font-weight: 300;
    color: #2c2c2c;
    margin-bottom: 20px;
    letter-spacing: -0.5px;
    text-transform: uppercase;
  }
  
  p {
    font-size: 16px;
    color: #666;
    margin-bottom: 40px;
    opacity: 0.8;
  }
  
  button {
    background: #2c2c2c;
    color: white;
    border: none;
    padding: 16px 32px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: all 0.3s ease;
    border-radius: 0;
    text-transform: uppercase;
    
    &:hover {
      background: #1a1a1a;
      transform: translateY(-1px);
      box-shadow: 0 4px 20px rgba(44, 44, 44, 0.2);
    }
  }
`;