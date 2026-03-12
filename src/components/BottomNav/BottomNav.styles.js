import styled from 'styled-components';

export const NavContainer = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1px solid rgba(44, 44, 44, 0.05);
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 16px 20px 24px;
  box-shadow: 0 -4px 40px rgba(44, 44, 44, 0.08);
  z-index: 1000;

  @media (min-width: 768px) {
    display: none;
  }
`;

export const AddButton = styled.button`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #2c2c2c;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  box-shadow: 0 6px 25px rgba(44, 44, 44, 0.25);
  transition: all 0.3s ease;
  margin-top: -26px;
  border: 3px solid white;
  position: relative;

  &:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 8px 30px rgba(44, 44, 44, 0.3);
    background: #1a1a1a;
  }

  &:active {
    transform: translateY(-1px) scale(1.01);
  }
`;

export const NavItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 8px 12px;

  .icon {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: 18px;
    background: ${props => props.$active ? 'rgba(44, 44, 44, 0.08)' : 'transparent'};
    color: ${props => props.$active ? '#2c2c2c' : '#999'};
    transition: all 0.3s ease;
    position: relative;
    border: 1px solid ${props => props.$active ? 'rgba(44, 44, 44, 0.1)' : 'transparent'};
  }

  span {
    font-size: 10px;
    font-weight: ${props => props.$active ? '500' : '400'};
    color: ${props => props.$active ? '#2c2c2c' : '#999'};
    transition: all 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  &:hover {
    transform: translateY(-1px);
  }

  &:hover .icon {
    background: ${props => props.$active ? 'rgba(44, 44, 44, 0.12)' : 'rgba(44, 44, 44, 0.05)'};
    color: ${props => props.$active ? '#2c2c2c' : '#666'};
    border-color: ${props => props.$active ? 'rgba(44, 44, 44, 0.15)' : 'rgba(44, 44, 44, 0.08)'};
  }

  &:hover span {
    color: ${props => props.$active ? '#2c2c2c' : '#666'};
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: -6px;
  right: -6px;
  background: #2c2c2c;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 500;
  border: 2px solid white;
`;