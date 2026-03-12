import styled from 'styled-components';

export const Container = styled.div`
  max-width: 700px;
  margin: 0 auto;
  padding: 40px;

  h1 {
    font-size: 32px;
    font-weight: 300;
    margin-bottom: 50px;
    color: #2c2c2c;
    text-align: center;
    letter-spacing: -0.5px;
    text-transform: uppercase;
  }
  
  @media (max-width: 768px) {
    padding: 20px;
    
    h1 {
      font-size: 28px;
      margin-bottom: 40px;
    }
  }
`;

export const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: #666;
  font-size: 14px;
  font-weight: 400;
  margin-bottom: 30px;
  padding: 12px 0;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border: none;
  cursor: pointer;

  &:hover {
    color: #2c2c2c;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export const ImageUpload = styled.div`
  label {
    display: block;
    width: 100%;
    height: 300px;
    border-radius: 0;
    overflow: hidden;
    cursor: pointer;
    background: #fafafa;
    border: 1px solid rgba(44, 44, 44, 0.1);
    transition: all 0.3s ease;

    &:hover {
      border-color: rgba(44, 44, 44, 0.2);
      background: #f5f5f5;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      color: #999;

      svg {
        font-size: 40px;
      }

      span {
        font-size: 14px;
        font-weight: 400;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
    }
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 16px 0;
  border: none;
  border-bottom: 1px solid rgba(44, 44, 44, 0.2);
  border-radius: 0;
  font-size: 16px;
  color: #2c2c2c;
  background: transparent;
  transition: border-color 0.3s ease;
  font-weight: 400;

  &:focus {
    outline: none;
    border-bottom-color: #2c2c2c;
  }

  &::placeholder {
    color: #999;
    font-weight: 400;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 16px 0;
  border: none;
  border-bottom: 1px solid rgba(44, 44, 44, 0.2);
  border-radius: 0;
  font-size: 16px;
  color: #2c2c2c;
  background: transparent;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.3s ease;
  font-weight: 400;
  min-height: 100px;

  &:focus {
    outline: none;
    border-bottom-color: #2c2c2c;
  }

  &::placeholder {
    color: #999;
    font-weight: 400;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 16px 0;
  border: none;
  border-bottom: 1px solid rgba(44, 44, 44, 0.2);
  border-radius: 0;
  font-size: 16px;
  color: #2c2c2c;
  background: transparent;
  cursor: pointer;
  transition: border-color 0.3s ease;
  font-weight: 400;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0 center;
  background-size: 20px;
  padding-right: 30px;

  option {
    background: white;
    color: #2c2c2c;
    padding: 10px;
  }

  &:focus {
    outline: none;
    border-bottom-color: #2c2c2c;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 18px;
  background: #2c2c2c;
  color: white;
  border: none;
  border-radius: 0;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.3s ease;
  margin-top: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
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

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 20px rgba(44, 44, 44, 0.2);
    
    &::before {
      left: 0;
    }
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;