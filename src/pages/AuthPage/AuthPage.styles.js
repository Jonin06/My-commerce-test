import styled from 'styled-components';

export const Container = styled.div`
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: white;

  .card {
    background: white;
    border: 1px solid rgba(44, 44, 44, 0.08);
    border-radius: 0;
    padding: 80px 60px;
    width: 100%;
    max-width: 500px;
    box-shadow: 0 8px 40px rgba(44, 44, 44, 0.08);

    h1 {
      text-align: center;
      font-size: 32px;
      font-weight: 300;
      margin-bottom: 50px;
      color: #2c2c2c;
      letter-spacing: -0.5px;
      text-transform: uppercase;
    }
    
    @media (max-width: 768px) {
      padding: 60px 40px;
      
      h1 {
        font-size: 28px;
        margin-bottom: 40px;
      }
    }
  }
`;

export const Tabs = styled.div`
  display: flex;
  gap: 0;
  margin-bottom: 50px;
  border-bottom: 1px solid rgba(44, 44, 44, 0.1);
`;

export const Tab = styled.button`
  flex: 1;
  padding: 20px 0;
  background: transparent;
  border: none;
  border-radius: 0;
  font-size: 14px;
  font-weight: 500;
  color: ${props => props.$active ? '#2c2c2c' : '#666'};
  cursor: pointer;
  position: relative;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 1px;
    background: ${props => props.$active ? '#2c2c2c' : 'transparent'};
    transition: background 0.3s ease;
  }

  &:hover {
    color: #2c2c2c;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

export const Input = styled.input`
  padding: 16px 0;
  border: none;
  border-bottom: 1px solid rgba(44, 44, 44, 0.2);
  border-radius: 0;
  font-size: 16px;
  background: transparent;
  color: #2c2c2c;
  transition: border-color 0.3s ease;
  font-weight: 400;

  &::placeholder {
    color: #999;
    font-weight: 400;
  }

  &:focus {
    outline: none;
    border-bottom-color: #2c2c2c;
  }
`;

export const Button = styled.button`
  padding: 18px;
  background: #2c2c2c;
  color: white;
  border: none;
  border-radius: 0;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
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

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 20px rgba(44, 44, 44, 0.2);
    
    &::before {
      left: 0;
    }
  }
`;

export const Link = styled.a`
  text-align: center;
  color: #666;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.3s ease;
  font-weight: 400;

  &:hover {
    color: #2c2c2c;
    text-decoration: underline;
  }
`;