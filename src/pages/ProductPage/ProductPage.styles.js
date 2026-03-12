import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  padding-bottom: 120px;

  @media (max-width: 768px) {
    padding: 20px;
    padding-bottom: 120px;
  }
`;

export const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 0;
  background: transparent;
  border: none;
  color: #666;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  margin-bottom: 30px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &:hover {
    color: #2c2c2c;
  }
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 60px;
  margin-bottom: 80px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

export const Info = styled.div`
  background: white;
  padding: 0;

  @media (max-width: 768px) {
    padding: 0;
  }

  label {
    font-weight: 500;
    font-size: 12px;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  p {
    margin: 20px 0;
    line-height: 1.6;
    color: #2c2c2c;
    font-size: 16px;
    font-weight: 400;
  }
`;

export const Title = styled.h1`
  font-size: 36px;
  margin-bottom: 16px;
  font-weight: 300;
  color: #2c2c2c;
  line-height: 1.2;
  letter-spacing: -0.5px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 14px;

  svg {
    font-size: 16px;
    color: #2c2c2c;
  }

  span {
    font-weight: 400;
    color: #2c2c2c;
  }

  .reviews {
    color: #666;
    font-weight: 400;
  }
`;

export const Price = styled.div`
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 30px;
  padding: 20px 0;
  border-top: 1px solid rgba(44, 44, 44, 0.1);
  border-bottom: 1px solid rgba(44, 44, 44, 0.1);

  .old {
    text-decoration: line-through;
    color: #999;
    font-size: 18px;
    font-weight: 400;
  }

  .current {
    font-size: 32px;
    font-weight: 500;
    color: #2c2c2c;
    letter-spacing: -0.5px;
  }

  .discount {
    background: #2c2c2c;
    color: white;
    padding: 6px 12px;
    border-radius: 0;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.5px;
  }
`;

export const QuantitySelector = styled.div`
  margin: 30px 0;

  label {
    display: block;
    margin-bottom: 16px;
  }

  .controls {
    display: inline-flex;
    align-items: center;
    gap: 0;
    background: transparent;
    border: 1px solid rgba(44, 44, 44, 0.2);
    border-radius: 0;

    button {
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      border-right: 1px solid rgba(44, 44, 44, 0.2);
      font-size: 16px;
      font-weight: 400;
      color: #2c2c2c;
      cursor: pointer;
      transition: all 0.3s ease;

      &:last-child {
        border-right: none;
        border-left: 1px solid rgba(44, 44, 44, 0.2);
      }

      &:hover {
        background: #2c2c2c;
        color: white;
      }
    }

    span {
      min-width: 60px;
      text-align: center;
      font-size: 16px;
      font-weight: 400;
      color: #2c2c2c;
      padding: 0 16px;
    }
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 16px;
  margin: 30px 0;

  @media (max-width: 768px) {
    flex-direction: column;
  }

  button {
    padding: 16px 32px;
    border-radius: 0;
    font-size: 12px;
    font-weight: 500;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    border: none;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    position: relative;
    overflow: hidden;
  }

  .cart {
    flex: 1;
    background: #2c2c2c;
    color: white;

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
  }

  .favorite {
    width: 60px;
    height: 60px;
    background: transparent;
    border: 1px solid rgba(44, 44, 44, 0.2);
    padding: 0;

    svg {
      font-size: 18px;
    }

    &:hover {
      border-color: #2c2c2c;
      background: rgba(44, 44, 44, 0.05);
    }
  }
`;

export const DeliveryInfo = styled.div`
  background: #fafafa;
  padding: 24px;
  border-radius: 0;
  margin-top: 30px;
  border: 1px solid rgba(44, 44, 44, 0.08);

  h4 {
    font-size: 14px;
    margin-bottom: 16px;
    font-weight: 500;
    color: #2c2c2c;
    display: flex;
    align-items: center;
    gap: 8px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  p {
    margin: 8px 0;
    font-size: 14px;
    color: #666;
    font-weight: 400;
    line-height: 1.5;
  }
`;
