import styled from 'styled-components';

export const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(44, 44, 44, 0.05);
  padding: 20px 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 1000;
  height: 80px;
  
  @media (max-width: 768px) {
    padding: 16px 20px;
  }
`;

export const Logo = styled.div`
  font-size: 18px;
  font-weight: 400;
  color: #2c2c2c;
  letter-spacing: 0.5px;
  
  a {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

export const UserInfo = styled.div`
  a {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #f8f9fa;
    border: 1px solid rgba(44, 44, 44, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    transition: all 0.3s ease;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    &:hover {
      border-color: rgba(44, 44, 44, 0.15);
      transform: scale(1.02);
    }
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .greeting {
    font-weight: 400;
    font-size: 12px;
    color: #666;
    opacity: 0.8;
  }

  .welcome {
    font-size: 16px;
    font-weight: 400;
    color: #2c2c2c;
  }

  .login-btn {
    background: transparent;
    color: #2c2c2c;
    border: 1px solid rgba(44, 44, 44, 0.2);
    padding: 12px 24px;
    border-radius: 0;
    font-weight: 500;
    font-size: 12px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: #2c2c2c;
      transition: left 0.3s ease;
      z-index: -1;
    }

    &:hover {
      color: white;
      border-color: #2c2c2c;
      
      &::before {
        left: 0;
      }
    }
  }
`;

export const SearchBar = styled.form`
  flex: 1;
  max-width: 400px;
  position: relative;
  display: flex;
  align-items: center;
  background: #fafafa;
  border: 1px solid rgba(44, 44, 44, 0.08);
  border-radius: 0;
  padding: 14px 20px;
  margin: 0 40px;

  svg {
    color: #666;
    margin-right: 12px;
    font-size: 16px;
  }

  input {
    flex: 1;
    border: none;
    background: transparent;
    font-size: 14px;
    color: #2c2c2c;
    font-weight: 400;
    
    &::placeholder {
      color: #999;
    }
    
    &:focus {
      outline: none;
    }
  }
  
  &:focus-within {
    border-color: rgba(44, 44, 44, 0.2);
  }
`;

export const IconGroup = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;

  .icon-wrapper {
    position: relative;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: 1px solid rgba(44, 44, 44, 0.08);
    border-radius: 50%;
    font-size: 16px;
    color: #2c2c2c;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: #fafafa;
      border-color: rgba(44, 44, 44, 0.15);
      transform: translateY(-1px);
    }

    &:active {
      transform: scale(0.98);
    }
  }

  .desktop-only {
    @media (max-width: 768px) {
      display: none;
    }
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: -6px;
  right: -6px;
  background: #2c2c2c;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 500;
  border: 2px solid white;
`;

export const NotificationDropdown = styled.div`
  position: absolute;
  top: 55px;
  right: 0;
  width: 340px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(44, 44, 44, 0.08);
  border-radius: 0;
  box-shadow: 0 8px 40px rgba(44, 44, 44, 0.12);
  z-index: 100;

  .header {
    padding: 20px 24px;
    border-bottom: 1px solid rgba(44, 44, 44, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
      font-size: 16px;
      font-weight: 400;
      color: #2c2c2c;
    }

    button {
      background: none;
      color: #666;
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;

      &:hover {
        color: #2c2c2c;
      }
    }
  }

  .list {
    max-height: 400px;
    overflow-y: auto;
  }

  .item {
    padding: 20px 24px;
    border-bottom: 1px solid rgba(44, 44, 44, 0.03);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(44, 44, 44, 0.02);
    }

    &.read {
      opacity: 0.6;
    }

    p {
      font-size: 14px;
      margin-bottom: 6px;
      color: #2c2c2c;
      font-weight: 400;
      line-height: 1.4;
    }

    span {
      font-size: 11px;
      color: #999;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  }
`;