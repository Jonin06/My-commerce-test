import styled from 'styled-components';

export const Container = styled.div`
  background: white;
  min-height: 100vh;
  padding: 40px;
  max-width: 800px;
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

export const ProductList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-bottom: 60px;
`;

export const ProductCard = styled.div`
  display: flex;
  align-items: center;
  padding: 30px 0;
  border-bottom: 1px solid rgba(44, 44, 44, 0.05);
  gap: 24px;
  
  &:last-child {
    border-bottom: none;
  }
  
  @media (max-width: 768px) {
    padding: 20px 0;
    gap: 16px;
  }
`;

export const ProductImage = styled.div`
  width: 100px;
  height: 100px;
  background: #fafafa;
  flex-shrink: 0;
  border-radius: 0;
  overflow: hidden;
  border: 1px solid rgba(44, 44, 44, 0.05);
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  @media (max-width: 768px) {
    width: 80px;
    height: 80px;
  }
`;

export const ProductInfo = styled.div`
  flex: 1;
  
  .free-shipping {
    font-size: 10px;
    font-weight: 500;
    color: #666;
    letter-spacing: 0.5px;
    margin-top: 6px;
    text-transform: uppercase;
  }
`;

export const ProductName = styled.h3`
  font-size: 16px;
  font-weight: 400;
  color: #2c2c2c;
  margin: 0 0 8px 0;
  line-height: 1.4;
`;

export const ProductPrice = styled.div`
  font-size: 18px;
  font-weight: 500;
  color: #2c2c2c;
`;

export const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  
  @media (max-width: 768px) {
    gap: 16px;
  }
`;

export const QuantityButton = styled.button`
  width: 36px;
  height: 36px;
  background: transparent;
  border: 1px solid rgba(44, 44, 44, 0.2);
  border-radius: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #2c2c2c;
  
  &:hover {
    background: #2c2c2c;
    color: white;
    border-color: #2c2c2c;
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

export const Quantity = styled.span`
  font-size: 16px;
  font-weight: 400;
  color: #2c2c2c;
  min-width: 24px;
  text-align: center;
`;

export const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  padding: 12px;
  transition: color 0.3s ease;
  
  &:hover {
    color: #2c2c2c;
  }
`;

export const Summary = styled.div`
  border-top: 1px solid rgba(44, 44, 44, 0.1);
  padding-top: 30px;
  margin-bottom: 40px;
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

export const SummaryLabel = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #666;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

export const SummaryValue = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: #2c2c2c;
`;

export const TotalRow = styled(SummaryRow)`
  border-top: 1px solid rgba(44, 44, 44, 0.1);
  padding-top: 20px;
  margin-bottom: 0;
  
  ${SummaryLabel} {
    font-size: 16px;
    font-weight: 500;
    color: #2c2c2c;
  }
  
  ${SummaryValue} {
    font-size: 20px;
    font-weight: 500;
    color: #2c2c2c;
  }
`;

export const CheckoutButton = styled.button`
  width: 100%;
  background: #2c2c2c;
  color: white;
  border: none;
  padding: 18px;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 0;
  text-transform: uppercase;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: #1a1a1a;
    transition: left 0.3s ease;
    z-index: -1;
  }
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 20px rgba(44, 44, 44, 0.2);
    
    &::before {
      left: 0;
    }
  }
  
  &:active {
    transform: translateY(0);
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 100px 20px;
  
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