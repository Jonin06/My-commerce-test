import styled from 'styled-components';

export const FilterContainer = styled.div`
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 20px;

  @media (max-width: 992px) {
    border: none;
    border-radius: 0;
    padding: 20px 20px 100px 20px;
  }

  h2 {
    font-size: 20px;
    margin-bottom: 20px;
    color: #2c2d2e;
  }
`;

export const FilterSection = styled.div`
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e5e5e5;

  &:last-of-type {
    border-bottom: none;
  }

  h3 {
    font-size: 16px;
    margin-bottom: 15px;
    font-weight: 600;
    color: #2c2d2e;
  }
`;

export const CheckboxGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  label {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    font-size: 14px;
    color: #2c2d2e;
    transition: color 0.3s;

    input {
      cursor: pointer;
      accent-color: #00A046;
    }

    &:hover {
      color: #00A046;
    }
  }
`;

export const RangeSlider = styled.div`
  input[type="range"] {
    width: 100%;
    cursor: pointer;
    accent-color: #00A046;
  }

  .values {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    font-size: 14px;
    color: #9ca3af;
  }
`;

export const ResetButton = styled.button`
  width: 100%;
  padding: 12px;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-weight: 600;
  color: #00A046;
  transition: all 0.3s;

  &:hover {
    background: #e8f5ee;
    border-color: #00A046;
  }
`;

export const ApplyButton = styled.button`
  width: calc(100% - 40px);
  padding: 14px;
  background: #00A046;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  color: white;
  font-size: 15px;
  margin-top: 10px;
  transition: all 0.3s ease;
  position: fixed;
  bottom: 90px;
  left: 20px;
  right: 20px;
  z-index: 10;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #008a3a;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;
