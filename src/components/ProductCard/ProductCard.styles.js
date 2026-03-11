import styled from 'styled-components';

export const Card = styled.div`
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    border-color: #00A046;
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  padding-top: 75%;
  overflow: hidden;
  background: #f4f5f6;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: 10px;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  color: white;

  &.discount {
    left: 10px;
    background: #ff6b6b;
  }

  &.badge {
    right: 10px;
    background: #00A046;
  }
`;

export const FavoriteIcon = styled.div`
  position: absolute;
  bottom: 10px;
  right: 10px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: white;
  border: 1px solid #e5e5e5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  svg {
    font-size: 16px;
    transition: all 0.3s ease;
    color: ${props => props.$isFavorite ? '#ff6b6b' : '#9ca3af'};
  }

  &:hover {
    transform: scale(1.15);
    background: ${props => props.$isFavorite ? '#ffe5e5' : '#f4f5f6'};
  }

  &:active {
    transform: scale(0.9);
    
    svg {
      transform: scale(1.3);
    }
  }
`;

export const Info = styled.div`
  padding: 16px;

  h3 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
    height: 44px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #2c2d2e;
  }

  .cart-btn {
    width: 100%;
    background: #00A046;
    color: white;
    padding: 10px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 13px;
    margin-top: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: all 0.3s ease;

    &:hover {
      background: #008a3a;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);
    }

    &:active {
      transform: scale(0.98);
    }
  }
`;

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
  font-size: 13px;
  color: #2c2d2e;

  svg {
    font-size: 12px;
    color: #ffc107;
  }

  .reviews {
    color: #9ca3af;
    font-size: 12px;
  }
`;

export const Price = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;

  .old {
    text-decoration: line-through;
    color: #9ca3af;
    font-size: 13px;
  }

  .current {
    font-size: 18px;
    font-weight: 700;
    color: #2c2d2e;
  }
`;
