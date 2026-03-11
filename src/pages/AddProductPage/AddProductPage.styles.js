import styled from 'styled-components';

export const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;

  h1 {
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 30px;
    color: #2c2d2e;
  }
`;

export const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  color: #00A046;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 20px;
  padding: 8px 0;
  transition: all 0.3s ease;

  &:hover {
    color: #008a3a;
    transform: translateX(-4px);
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ImageUpload = styled.div`
  label {
    display: block;
    width: 100%;
    height: 300px;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
    background: #f4f5f6;
    border: 2px dashed #e5e5e5;
    transition: all 0.3s ease;

    &:hover {
      border-color: #00A046;
      background: #e8f5ee;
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
      gap: 12px;
      color: #9ca3af;

      svg {
        font-size: 48px;
      }

      span {
        font-size: 16px;
        font-weight: 600;
      }
    }
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 16px;
  color: #2c2d2e;
  background: white;
  transition: all 0.3s ease;

  &:focus {
    border-color: #00A046;
    box-shadow: 0 0 0 3px rgba(0, 160, 70, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 16px;
  color: #2c2d2e;
  background: white;
  font-family: inherit;
  resize: vertical;
  transition: all 0.3s ease;

  &:focus {
    border-color: #00A046;
    box-shadow: 0 0 0 3px rgba(0, 160, 70, 0.1);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 16px;
  color: #2c2d2e;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;

  option {
    background: white;
    color: #2c2d2e;
  }

  &:focus {
    border-color: #00A046;
    box-shadow: 0 0 0 3px rgba(0, 160, 70, 0.1);
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 16px;
  background: #00A046;
  color: white;
  border-radius: 8px;
  font-size: 17px;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);
  transition: all 0.3s ease;
  margin-top: 10px;

  &:hover {
    transform: translateY(-2px);
    background: #008a3a;
    box-shadow: 0 6px 16px rgba(0, 160, 70, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`;
