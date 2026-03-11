import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 15px;
  padding-bottom: 100px;

  @media (max-width: 768px) {
    padding: 10px;
    padding-bottom: 100px;
  }
`;

export const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: transparent;
  border: none;
  color: #2c2d2e;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 15px;
  transition: all 0.2s ease;

  &:hover {
    color: #00A046;
    transform: translateX(-3px);
  }
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 30px;
  margin-bottom: 40px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const Info = styled.div`
  background: white;
  border-radius: 16px;
  padding: 28px;
  border: 1px solid #e5e5e5;

  @media (max-width: 768px) {
    padding: 20px;
  }

  label {
    font-weight: 600;
    font-size: 13px;
    color: #9ca3af;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  p {
    margin: 16px 0;
    line-height: 1.7;
    color: #2c2d2e;
    font-size: 15px;
  }
`;

export const Title = styled.h1`
  font-size: 28px;
  margin-bottom: 12px;
  font-weight: 800;
  color: #2c2d2e;
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 16px;
  font-size: 14px;

  svg {
    font-size: 16px;
  }

  span {
    font-weight: 700;
    color: #2c2d2e;
  }

  .reviews {
    color: #9ca3af;
    font-weight: 500;
  }
`;

export const Price = styled.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 20px;
  padding: 16px 0;
  border-top: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;

  .old {
    text-decoration: line-through;
    color: #9ca3af;
    font-size: 18px;
    font-weight: 600;
  }

  .current {
    font-size: 32px;
    font-weight: 900;
    color: #2c2d2e;
    letter-spacing: -0.02em;
  }

  .discount {
    background: #ff4757;
    color: white;
    padding: 4px 10px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 700;
  }
`;

export const QuantitySelector = styled.div`
  margin: 24px 0;

  label {
    display: block;
    margin-bottom: 12px;
  }

  .controls {
    display: inline-flex;
    align-items: center;
    gap: 0;
    background: #f4f5f6;
    border-radius: 10px;
    padding: 4px;

    button {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white;
      border: none;
      border-radius: 8px;
      font-size: 20px;
      font-weight: 700;
      color: #2c2d2e;
      cursor: pointer;
      transition: all 0.2s ease;

      &:hover {
        background: #00A046;
        color: white;
      }

      &:active {
        transform: scale(0.95);
      }
    }

    span {
      min-width: 50px;
      text-align: center;
      font-size: 18px;
      font-weight: 700;
      color: #2c2d2e;
    }
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 10px;
  margin: 24px 0;

  @media (max-width: 768px) {
    flex-direction: column;
  }

  button {
    padding: 16px 24px;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 700;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: none;
  }

  .cart {
    flex: 1;
    background: #00A046;
    color: white;

    &:hover {
      background: #008a3a;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(0, 160, 70, 0.3);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .favorite {
    width: 56px;
    height: 56px;
    background: white;
    border: 2px solid #e5e5e5;
    padding: 0;

    svg {
      font-size: 20px;
    }

    &:hover {
      border-color: #ff4757;
      background: #fff5f5;
    }
  }
`;

export const DeliveryInfo = styled.div`
  background: #e8f5ee;
  padding: 20px;
  border-radius: 12px;
  margin-top: 24px;
  border: 1px solid #c3e6cb;

  h4 {
    font-size: 15px;
    margin-bottom: 12px;
    font-weight: 700;
    color: #2c2d2e;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  p {
    margin: 6px 0;
    font-size: 14px;
    color: #2c2d2e;
    font-weight: 500;
    line-height: 1.5;
  }
`;
