import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 60px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 20px;
  }
`;

export const Sidebar = styled.aside`
  background: white;
  border: 1px solid rgba(44, 44, 44, 0.08);
  border-radius: 0;
  padding: 0;
  height: fit-content;
`;

export const Tab = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  cursor: pointer;
  font-weight: 400;
  font-size: 14px;
  transition: all 0.3s ease;
  background: ${props => props.$active ? 'rgba(44, 44, 44, 0.05)' : 'transparent'};
  color: ${props => props.$active ? '#2c2c2c' : '#666'};
  border-bottom: 1px solid rgba(44, 44, 44, 0.05);
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &:hover {
    background: rgba(44, 44, 44, 0.03);
    color: #2c2c2c;
  }

  svg {
    font-size: 16px;
  }
`;

export const Content = styled.main`
  background: white;
  border: 1px solid rgba(44, 44, 44, 0.08);
  border-radius: 0;
  padding: 60px;
  
  @media (max-width: 768px) {
    padding: 40px 30px;
  }
`;

export const Section = styled.div`
  h2 {
    font-size: 32px;
    font-weight: 300;
    margin-bottom: 40px;
    color: #2c2c2c;
    letter-spacing: -0.5px;
    text-transform: uppercase;
  }

  .avatar-section {
    display: flex;
    align-items: center;
    gap: 30px;
    margin-bottom: 50px;
    padding-bottom: 30px;
    border-bottom: 1px solid rgba(44, 44, 44, 0.1);

    .avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: #fafafa;
      border: 1px solid rgba(44, 44, 44, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #666;
      font-size: 40px;
    }

    button {
      padding: 12px 24px;
      background: transparent;
      border: 1px solid rgba(44, 44, 44, 0.2);
      border-radius: 0;
      font-weight: 500;
      font-size: 12px;
      cursor: pointer;
      color: #2c2c2c;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: all 0.3s ease;

      &:hover {
        background: #2c2c2c;
        color: white;
      }
    }
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 30px;
    max-width: 500px;

    label {
      display: flex;
      flex-direction: column;
      gap: 12px;
      font-weight: 500;
      font-size: 12px;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;

      input {
        padding: 16px 0;
        border: none;
        border-bottom: 1px solid rgba(44, 44, 44, 0.2);
        border-radius: 0;
        font-size: 16px;
        background: transparent;
        color: #2c2c2c;
        font-weight: 400;
        transition: border-color 0.3s ease;

        &::placeholder {
          color: #999;
        }

        &:focus {
          outline: none;
          border-bottom-color: #2c2c2c;
        }
      }
    }

    .save-btn {
      padding: 18px;
      background: #2c2c2c;
      color: white;
      border: none;
      border-radius: 0;
      font-weight: 500;
      font-size: 12px;
      cursor: pointer;
      margin-top: 20px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: all 0.3s ease;

      &:hover {
        background: #1a1a1a;
        transform: translateY(-1px);
        box-shadow: 0 4px 20px rgba(44, 44, 44, 0.2);
      }
    }
  }

  .orders {
    display: grid;
    gap: 30px;
  }

  .order-card {
    padding: 30px;
    border: 1px solid rgba(44, 44, 44, 0.08);
    background: white;
    border-radius: 0;

    .order-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20px;
      font-weight: 500;
      color: #2c2c2c;
    }

    .status {
      padding: 6px 16px;
      border-radius: 0;
      font-size: 10px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;

      &.доставлен {
        background: rgba(44, 44, 44, 0.1);
        color: #2c2c2c;
      }

      &.в {
        background: rgba(44, 44, 44, 0.05);
        color: #666;
      }

      &.обработка {
        background: rgba(44, 44, 44, 0.03);
        color: #999;
      }
    }

    p {
      margin: 8px 0;
      color: #666;
      font-size: 14px;
    }

    .total {
      font-weight: 500;
      color: #2c2c2c;
      margin-top: 16px;
      font-size: 16px;
    }

    button {
      margin-top: 20px;
      padding: 12px 24px;
      background: transparent;
      border: 1px solid rgba(44, 44, 44, 0.2);
      color: #2c2c2c;
      border-radius: 0;
      cursor: pointer;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: all 0.3s ease;

      &:hover {
        background: #2c2c2c;
        color: white;
      }
    }
  }

  .address-card {
    padding: 30px;
    border: 1px solid rgba(44, 44, 44, 0.08);
    background: white;
    border-radius: 0;
    margin-bottom: 30px;

    h3 {
      margin-bottom: 12px;
      color: #2c2c2c;
      font-weight: 500;
      font-size: 16px;
    }

    p {
      color: #666;
      line-height: 1.6;
    }

    button {
      padding: 12px 24px;
      background: transparent;
      border: 1px solid rgba(44, 44, 44, 0.2);
      border-radius: 0;
      cursor: pointer;
      color: #2c2c2c;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      transition: all 0.3s ease;

      &:hover {
        background: #2c2c2c;
        color: white;
      }

      &.delete {
        border-color: rgba(44, 44, 44, 0.3);
        color: #666;

        &:hover {
          background: #2c2c2c;
          color: white;
        }
      }
    }
  }

  .add-btn {
    padding: 18px 32px;
    background: #2c2c2c;
    color: white;
    border: none;
    border-radius: 0;
    font-weight: 500;
    font-size: 12px;
    cursor: pointer;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    transition: all 0.3s ease;

    &:hover {
      background: #1a1a1a;
      transform: translateY(-1px);
      box-shadow: 0 4px 20px rgba(44, 44, 44, 0.2);
    }
  }

  .checkbox {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 20px 0;
    border-bottom: 1px solid rgba(44, 44, 44, 0.05);
    cursor: pointer;
    color: #2c2c2c;
    font-size: 14px;
    font-weight: 400;
    transition: all 0.3s ease;

    input {
      cursor: pointer;
      accent-color: #2c2c2c;
      width: 16px;
      height: 16px;
    }

    &:hover {
      color: #1a1a1a;
    }
  }
`;