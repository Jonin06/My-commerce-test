import styled from 'styled-components';

export const Container = styled.div`
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;

  .card {
    background: white;
    border: 1px solid #e5e5e5;
    border-radius: 12px;
    padding: 60px;
    width: 100%;
    max-width: 480px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);

    h1 {
      text-align: center;
      font-size: 36px;
      font-weight: 800;
      margin-bottom: 35px;
      color: #00A046;
    }
  }
`;

export const Tabs = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 35px;
  padding: 6px;
  background: #f4f5f6;
  border-radius: 12px;
`;

export const Tab = styled.button`
  flex: 1;
  padding: 16px;
  background: ${props => props.$active ? '#00A046' : 'transparent'};
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 700;
  color: ${props => props.$active ? 'white' : '#9ca3af'};
  cursor: pointer;
  position: relative;
  transition: all 0.3s;

  &:hover {
    color: ${props => props.$active ? 'white' : '#00A046'};
    background: ${props => props.$active ? '#00A046' : '#e8f5ee'};
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Input = styled.input`
  padding: 16px 20px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 15px;
  background: white;
  color: #2c2d2e;
  transition: all 0.3s;

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    border-color: #00A046;
    box-shadow: 0 0 0 3px rgba(0, 160, 70, 0.1);
  }
`;

export const Button = styled.button`
  padding: 18px;
  background: #00A046;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 15px;
  box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);

  &:hover {
    transform: translateY(-2px);
    background: #008a3a;
    box-shadow: 0 6px 16px rgba(0, 160, 70, 0.4);
  }
`;

export const Link = styled.a`
  text-align: center;
  color: #00A046;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.3s;

  &:hover {
    color: #008a3a;
    text-decoration: underline;
  }
`;
