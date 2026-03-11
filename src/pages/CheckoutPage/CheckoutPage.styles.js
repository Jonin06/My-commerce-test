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
    margin-bottom: 30px;
    color: #2c2d2e;
    font-weight: 700;

    @media (max-width: 768px) {
      font-size: 24px;
      margin-bottom: 20px;
    }
  }
`;

export const Stepper = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 40px;
  position: relative;
  background: white;
  padding: 30px;
  border-radius: 12px;
  border: 1px solid #e5e5e5;

  @media (max-width: 768px) {
    padding: 20px 10px;
  }

  &::before {
    content: '';
    position: absolute;
    top: 50px;
    left: 15%;
    right: 15%;
    height: 2px;
    background: #e5e5e5;
    z-index: 0;

    @media (max-width: 768px) {
      left: 10%;
      right: 10%;
      top: 40px;
    }
  }
`;

export const Step = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 1;
  flex: 1;

  @media (max-width: 768px) {
    gap: 8px;
  }

  .number {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: ${props => props.$completed ? '#00A046' : props.$active ? '#00A046' : '#f4f5f6'};
    color: ${props => props.$active || props.$completed ? 'white' : '#9ca3af'};
    border: 2px solid ${props => props.$completed ? '#00A046' : props.$active ? '#00A046' : '#e5e5e5'};
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 18px;
    transition: all 0.3s ease;
    box-shadow: ${props => props.$active ? '0 4px 12px rgba(0, 160, 70, 0.3)' : 'none'};

    @media (max-width: 768px) {
      width: 40px;
      height: 40px;
      font-size: 16px;
    }
  }

  span {
    font-size: 14px;
    font-weight: 600;
    color: ${props => props.$active || props.$completed ? '#2c2d2e' : '#9ca3af'};
    text-align: center;

    @media (max-width: 768px) {
      font-size: 11px;
    }
  }
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 20px;

  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
`;

export const Form = styled.form`
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const FormSection = styled.div`
  h2 {
    font-size: 20px;
    margin-bottom: 20px;
    color: #2c2d2e;
    font-weight: 700;
  }

  input,
  select {
    width: 100%;
    padding: 16px 18px;
    border: 2px solid #e5e5e5;
    border-radius: 12px;
    margin-bottom: 16px;
    font-size: 16px;
    color: #2c2d2e;
    background: #f9fafb;
    transition: all 0.3s ease;
    box-sizing: border-box;
    font-weight: 500;

    &::placeholder {
      color: #9ca3af;
      font-weight: 400;
    }

    &:hover {
      border-color: #d1d5db;
      background: white;
    }

    &:focus {
      border-color: #00A046;
      background: white;
      outline: none;
      box-shadow: 0 0 0 4px rgba(0, 160, 70, 0.1);
    }
  }

  select {
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%239ca3af' d='M6 9L1 4h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 18px center;
    padding-right: 45px;

    option {
      color: #2c2d2e;
      background: white;
      font-weight: 500;
    }
  }

  .input-row {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 12px;
    margin-bottom: 12px;

    input {
      margin-bottom: 0;
    }
  }
`;

export const RadioOption = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 2px solid ${props => props.$checked ? '#00A046' : '#e5e5e5'};
  background: ${props => props.$checked ? '#e8f5ee' : 'white'};
  border-radius: 8px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00A046;
    background: #e8f5ee;
  }

  input[type="radio"] {
    cursor: pointer;
    width: 20px;
    height: 20px;
    accent-color: #00A046;
  }

  .option-content {
    flex: 1;

    .option-title {
      font-size: 15px;
      font-weight: 600;
      color: #2c2d2e;
      margin-bottom: 4px;
    }

    .option-subtitle {
      font-size: 13px;
      color: #9ca3af;
    }
  }

  .option-price {
    font-size: 16px;
    font-weight: 700;
    color: #00A046;
  }
`;

export const ConfirmationBox = styled.div`
  background: #f4f5f6;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;

  .info-row {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #e5e5e5;

    &:last-child {
      border-bottom: none;
    }

    .label {
      color: #9ca3af;
      font-size: 14px;
    }

    .value {
      color: #2c2d2e;
      font-weight: 600;
      font-size: 14px;
      text-align: right;
    }
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 24px;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Button = styled.button`
  flex: 1;
  padding: 16px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &.primary {
    background: #00A046;
    color: white;

    &:hover {
      background: #008a3a;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);
    }

    &:active {
      transform: translateY(0);
    }

    &:disabled {
      background: #9ca3af;
      cursor: not-allowed;
      transform: none;
    }
  }

  &.secondary {
    background: white;
    color: #2c2d2e;
    border: 1px solid #e5e5e5;

    &:hover {
      background: #f4f5f6;
      border-color: #00A046;
    }

    &:active {
      transform: scale(0.98);
    }
  }
`;

export const OrderSummary = styled.div`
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
    margin-bottom: 20px;
    color: #2c2d2e;
    font-weight: 700;
  }

  .items-list {
    max-height: 300px;
    overflow-y: auto;
    margin-bottom: 20px;

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: #f4f5f6;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb {
      background: #00A046;
      border-radius: 3px;
    }
  }

  .item {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
    padding-bottom: 16px;
    border-bottom: 1px solid #e5e5e5;

    &:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }

    img {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: 8px;
    }

    .item-info {
      flex: 1;

      .item-name {
        font-size: 14px;
        font-weight: 600;
        color: #2c2d2e;
        margin-bottom: 4px;
        line-height: 1.4;
      }

      .item-details {
        font-size: 13px;
        color: #9ca3af;
      }

      .item-price {
        font-size: 15px;
        font-weight: 700;
        color: #2c2d2e;
        margin-top: 4px;
      }
    }
  }

  .summary-line {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    font-size: 15px;
    color: #2c2d2e;

    .label {
      color: #9ca3af;
    }

    .value {
      font-weight: 600;
    }

    &.total {
      font-size: 20px;
      font-weight: 700;
      padding-top: 16px;
      border-top: 1px solid #e5e5e5;
      margin-top: 16px;
      color: #2c2d2e;

      .label {
        color: #2c2d2e;
      }

      .value {
        color: #00A046;
      }
    }
  }
`;
