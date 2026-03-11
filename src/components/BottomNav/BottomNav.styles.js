import styled from 'styled-components';

export const NavContainer = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 1px solid #e5e5e5;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 12px 20px 20px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  z-index: 1000;

  @media (min-width: 768px) {
    display: none;
  }
`;

export const AddButton = styled.button`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #00A046;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);
  transition: all 0.3s ease;
  margin-top: -30px;
  border: 4px solid white;

  &:hover {
    transform: scale(1.1);
    background: #008a3a;
    box-shadow: 0 6px 16px rgba(0, 160, 70, 0.4);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const NavItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.3s ease;

  .icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    font-size: 20px;
    background: ${props => props.$active ? '#e8f5ee' : 'transparent'};
    color: ${props => props.$active ? '#00A046' : '#9ca3af'};
    transition: all 0.3s ease;
    position: relative;
  }

  span {
    font-size: 11px;
    font-weight: 600;
    color: ${props => props.$active ? '#00A046' : '#9ca3af'};
    transition: all 0.3s ease;
  }

  &:hover .icon {
    background: ${props => props.$active ? '#e8f5ee' : '#f4f5f6'};
    color: ${props => props.$active ? '#00A046' : '#2c2d2e'};
  }

  &:hover span {
    color: ${props => props.$active ? '#00A046' : '#2c2d2e'};
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  background: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  border: 2px solid white;
`;
