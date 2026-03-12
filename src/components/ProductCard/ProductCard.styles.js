import styled from 'styled-components';

export const Card = styled.div`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.02);
  
  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
  }
  
  &:active {
    transform: translateY(-3px);
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  padding-top: 100%;
  overflow: hidden;
  background: #f8f9fa;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  background: #00d084;
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 16px rgba(0, 208, 132, 0.3);
  animation: float 3s ease-in-out infinite;

  &.discount {
    background: #ff3b30;
    box-shadow: 0 4px 16px rgba(255, 59, 48, 0.3);
  }

  &.badge {
    background: #007aff;
    box-shadow: 0 4px 16px rgba(0, 122, 255, 0.3);
  }
`;

export const FavoriteIcon = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.05);

  svg {
    font-size: 16px;
    color: ${props => props.$isFavorite ? '#ff3b30' : '#8e8e93'};
    transition: all 0.3s ease;
  }

  &:hover {
    background: white;
    transform: scale(1.1);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const Info = styled.div`
  padding: 16px;

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 8px;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .cart-btn {
    width: 100%;
    background: #00d084;
    color: white;
    padding: 12px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 600;
    margin-top: 16px;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    box-shadow: 0 4px 16px rgba(0, 208, 132, 0.2);

    &:hover {
      background: #00b574;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0, 208, 132, 0.3);
    }

    &:active {
      transform: translateY(0);
    }

    svg {
      font-size: 16px;
    }
  }
`;

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;

  svg {
    font-size: 14px;
    color: #ffb800;
  }

  span {
    font-size: 14px;
    font-weight: 500;
    color: #1a1a1a;
  }

  .reviews {
    color: #8e8e93;
    font-weight: 400;
  }
`;

export const Price = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;

  .current {
    font-size: 18px;
    font-weight: 700;
    color: #1a1a1a;
  }

  .old {
    font-size: 14px;
    color: #8e8e93;
    text-decoration: line-through;
    font-weight: 400;
  }
`;
