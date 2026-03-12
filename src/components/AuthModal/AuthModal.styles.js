import styled from 'styled-components';

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(44, 44, 44, 0.6);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
`;

export const ModalContainer = styled.div`
  background: white;
  border-radius: 0;
  width: 100%;
  max-width: 420px;
  padding: 60px 50px;
  position: relative;
  box-shadow: 0 8px 40px rgba(44, 44, 44, 0.15);
  
  @media (max-width: 768px) {
    padding: 40px 30px;
    max-width: 360px;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 24px;
  right: 24px;
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #999;
  transition: color 0.3s ease;
  
  &:hover {
    color: #2c2c2c;
  }
`;

export const Title = styled.h2`
  font-size: 28px;
  font-weight: 300;
  color: #2c2c2c;
  text-align: center;
  margin-bottom: 50px;
  letter-spacing: -0.5px;
  text-transform: uppercase;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-bottom: 40px;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Label = styled.label`
  font-size: 11px;
  font-weight: 500;
  color: #666;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

export const Input = styled.input`
  padding: 16px 0;
  border: none;
  border-bottom: 1px solid rgba(44, 44, 44, 0.2);
  background: transparent;
  font-size: 16px;
  color: #2c2c2c;
  outline: none;
  font-weight: 400;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-bottom-color: #2c2c2c;
  }
  
  &::placeholder {
    color: #999;
  }
`;

export const SubmitButton = styled.button`
  background: #2c2c2c;
  color: white;
  border: none;
  padding: 18px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 20px;
  border-radius: 0;
  text-transform: uppercase;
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
  
  &:active {
    transform: translateY(0);
  }
`;

export const SocialButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 30px;
`;

export const SocialButton = styled.button`
  background: transparent;
  border: 1px solid rgba(44, 44, 44, 0.2);
  padding: 16px;
  font-size: 12px;
  font-weight: 500;
  color: #2c2c2c;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  transition: all 0.3s ease;
  border-radius: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  span {
    font-size: 16px;
  }
  
  &:hover {
    background: rgba(44, 44, 44, 0.05);
    border-color: #2c2c2c;
  }
`;

export const ToggleText = styled.div`
  text-align: center;
  font-size: 14px;
  color: #666;
  font-weight: 400;
`;

export const ToggleLink = styled.button`
  background: none;
  border: none;
  color: #2c2c2c;
  font-weight: 500;
  cursor: pointer;
  margin-left: 8px;
  text-decoration: underline;
  transition: color 0.3s ease;
  
  &:hover {
    color: #1a1a1a;
  }
`;