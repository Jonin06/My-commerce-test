import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  padding-bottom: 100px;

  @media (max-width: 768px) {
    padding: 15px;
    padding-bottom: 100px;
  }

  h1 {
    font-size: 28px;
    margin-bottom: 24px;
    color: #2c2d2e;
    font-weight: 700;

    @media (max-width: 768px) {
      font-size: 24px;
      margin-bottom: 16px;
    }
  }
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 20px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

export const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const CartItem = styled.div`
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 16px;
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: 16px;
  align-items: center;
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    grid-template-columns: 70px 1fr;
    gap: 12px;
    padding: 12px;
  }

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }

  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 8px;

    @media (max-width: 768px) {
      width: 70px;
      height: 70px;
    }
  }

  .info {
    display: flex;
    flex-direction: column;
    gap: 8px;

    h3 {
      font-size: 16px;
      font-weight: 600;
      color: #2c2d2e;
      line-height: 1.4;
      margin: 0;

      @media (max-width: 768px) {
        font-size: 14px;
      }
    }

    .price {
      color: #9ca3af;
      font-size: 14px;
      font-weight: 500;

      @media (max-width: 768px) {
        font-size: 13px;
      }
    }

    .mobile-controls {
      display: none;

      @media (max-width: 768px) {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 8px;
      }
    }
  }

  .desktop-controls {
    display: flex;
    align-items: center;
    gap: 20px;

    @media (max-width: 768px) {
      display: none;
    }
  }

  .quantity {
    display: flex;
    align-items: center;
    gap: 12px;
    background: #f4f5f6;
    padding: 6px 12px;
    border-radius: 8px;

    button {
      width: 28px;
      height: 28px;
      border-radius: 6px;
      background: white;
      border: 1px solid #e5e5e5;
      font-size: 16px;
      font-weight: 600;
      color: #2c2d2e;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;

      &:hover {
        background: #00A046;
        color: white;
        border-color: #00A046;
      }

      &:active {
        transform: scale(0.95);
      }
    }

    span {
      font-size: 15px;
      font-weight: 600;
      min-width: 24px;
      text-align: center;
      color: #2c2d2e;
    }
  }

  .total {
    font-size: 18px;
    font-weight: 700;
    color: #2c2d2e;
    min-width: 90px;
    text-align: right;

    @media (max-width: 768px) {
      font-size: 16px;
    }
  }

  .remove {
    color: #9ca3af;
    font-size: 18px;
    padding: 8px;
    background: transparent;
    border-radius: 8px;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background: #fff5f5;
      color: #ff4757;
    }

    &:active {
      transform: scale(0.95);
    }
  }
`;

export const Summary = styled.div`
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 20px;
  height: fit-content;
  position: sticky;
  top: 20px;

  @media (max-width: 992px) {
    position: static;
  }

  h2 {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 20px;
    color: #2c2d2e;
  }

  .line {
    display: flex;
    justify-content: space-between;
    margin: 12px 0;
    font-size: 15px;
    color: #2c2d2e;

    span:first-child {
      color: #9ca3af;
    }

    span:last-child {
      font-weight: 600;
    }

    &.discount {
      color: #00A046;
      
      span:first-child {
        color: #00A046;
      }
    }

    &.total {
      font-size: 20px;
      font-weight: 700;
      padding-top: 16px;
      border-top: 1px solid #e5e5e5;
      margin-top: 16px;
      color: #2c2d2e;

      span:first-child {
        color: #2c2d2e;
      }
    }
  }

  .promo-applied {
    background: #e8f5ee;
    color: #00A046;
    padding: 12px 16px;
    border-radius: 8px;
    margin: 16px 0;
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .checkout {
    width: 100%;
    background: #00A046;
    color: white;
    padding: 16px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    margin-top: 20px;
    border: none;
    transition: all 0.3s ease;

    &:hover {
      background: #008a3a;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);
    }

    &:active {
      transform: translateY(0);
    }
  }
`;

export const PromoCode = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;

  input {
    flex: 1;
    padding: 12px 16px;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    font-size: 14px;
    background: white;
    color: #2c2d2e;
    transition: all 0.3s ease;

    &::placeholder {
      color: #9ca3af;
    }

    &:focus {
      border-color: #00A046;
      outline: none;
      box-shadow: 0 0 0 3px rgba(0, 160, 70, 0.1);
    }
  }

  button {
    padding: 12px 20px;
    background: white;
    color: #00A046;
    border: 1px solid #00A046;
    border-radius: 8px;
    font-weight: 600;
    font-size: 14px;
    white-space: nowrap;
    transition: all 0.3s ease;

    &:hover {
      background: #00A046;
      color: white;
    }

    &:active {
      transform: scale(0.98);
    }
  }
`;

export const EmptyCart = styled.div`
  text-align: center;
  padding: 80px 20px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e5e5e5;

  @media (max-width: 768px) {
    padding: 60px 20px;
  }

  .icon {
    font-size: 64px;
    color: #e5e5e5;
    margin-bottom: 20px;
  }

  h2 {
    font-size: 24px;
    color: #2c2d2e;
    margin-bottom: 12px;
    font-weight: 700;
  }

  p {
    color: #9ca3af;
    margin-bottom: 30px;
    font-size: 15px;
  }

  button {
    background: #00A046;
    color: white;
    padding: 14px 32px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: #008a3a;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);
    }
  }
`;