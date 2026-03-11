import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 30px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

export const Sidebar = styled.aside`
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 20px;
  height: fit-content;
`;

export const Tab = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  margin-bottom: 10px;
  transition: all 0.3s;
  background: ${props => props.$active ? '#e8f5ee' : 'transparent'};
  color: ${props => props.$active ? '#00A046' : '#2c2d2e'};

  &:hover {
    background: ${props => props.$active ? '#e8f5ee' : '#f4f5f6'};
    color: ${props => props.$active ? '#00A046' : '#2c2d2e'};
  }

  svg {
    font-size: 18px;
  }
`;

export const Content = styled.main`
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 40px;
`;

export const Section = styled.div`
  h2 {
    font-size: 28px;
    margin-bottom: 30px;
    color: #2c2d2e;
  }

  .avatar-section {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 40px;

    .avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: #f4f5f6;
      border: 2px solid #e5e5e5;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #00A046;
      font-size: 40px;
    }

    button {
      padding: 10px 20px;
      background: white;
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      color: #2c2d2e;

      &:hover {
        background: #e8f5ee;
        border-color: #00A046;
        color: #00A046;
      }
    }
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 20px;
    max-width: 500px;

    label {
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-weight: 600;
      color: #2c2d2e;

      input {
        padding: 12px;
        border: 1px solid #e5e5e5;
        border-radius: 8px;
        font-size: 14px;
        background: white;
        color: #2c2d2e;

        &::placeholder {
          color: #9ca3af;
        }

        &:focus {
          border-color: #00A046;
          box-shadow: 0 0 0 3px rgba(0, 160, 70, 0.1);
        }
      }
    }

    .save-btn {
      padding: 15px;
      background: #00A046;
      color: white;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 10px;

      &:hover {
        background: #008a3a;
      }
    }
  }

  .orders {
    display: grid;
    gap: 20px;
  }

  .order-card {
    padding: 20px;
    border: 1px solid #e5e5e5;
    background: white;
    border-radius: 12px;

    .order-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 15px;
      font-weight: 600;
      color: #2c2d2e;
    }

    .status {
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 12px;

      &.доставлен {
        background: #e8f5ee;
        color: #00A046;
      }

      &.в {
        background: #fff3cd;
        color: #856404;
      }

      &.обработка {
        background: #d1ecf1;
        color: #0c5460;
      }
    }

    p {
      margin: 5px 0;
      color: #9ca3af;
    }

    .total {
      font-weight: bold;
      color: #2c2d2e;
      margin-top: 10px;
    }

    button {
      margin-top: 15px;
      padding: 10px 20px;
      background: #00A046;
      color: white;
      border-radius: 8px;
      cursor: pointer;

      &:hover {
        background: #008a3a;
      }
    }
  }

  .address-card {
    padding: 20px;
    border: 1px solid #e5e5e5;
    background: white;
    border-radius: 12px;
    margin-bottom: 20px;

    h3 {
      margin-bottom: 10px;
      color: #2c2d2e;
    }

    p {
      color: #9ca3af;
    }

    button {
      padding: 10px 20px;
      background: white;
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      cursor: pointer;
      color: #2c2d2e;

      &:hover {
        background: #f4f5f6;
      }

      &.delete {
        background: #ffe5e5;
        color: #ff6b6b;
        border-color: #ff6b6b;

        &:hover {
          background: #ff6b6b;
          color: white;
        }
      }
    }
  }

  .add-btn {
    padding: 15px 30px;
    background: #00A046;
    color: white;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;

    &:hover {
      background: #008a3a;
    }
  }

  .checkbox {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px;
    border: 1px solid #e5e5e5;
    background: white;
    border-radius: 8px;
    margin-bottom: 15px;
    cursor: pointer;
    color: #2c2d2e;

    input {
      cursor: pointer;
      accent-color: #00A046;
    }

    &:hover {
      border-color: #00A046;
      background: #e8f5ee;
    }
  }
`;
