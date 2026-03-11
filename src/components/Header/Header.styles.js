import styled from 'styled-components';

export const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: #ffffff;
  border-bottom: 1px solid #e5e5e5;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  padding: 15px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 1000;
  height: 80px;
`;

export const Logo = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #00A046;
  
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
    gap: 12px;
  }

  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #f4f5f6;
    border: 2px solid #e5e5e5;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .greeting {
    font-weight: 400;
    font-size: 13px;
    color: #9ca3af;
  }

  .welcome {
    font-size: 20px;
    font-weight: 700;
    color: #2c2d2e;
  }

  .login-btn {
    background: #00A046;
    color: white;
    padding: 10px 24px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 14px;
    transition: all 0.3s;

    &:hover {
      background: #008a3a;
    }
  }
`;

export const SearchBar = styled.form`
  flex: 1;
  max-width: 500px;
  position: relative;
  display: flex;
  align-items: center;
  background: #f4f5f6;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 12px 18px;

  svg {
    color: #9ca3af;
    margin-right: 10px;
    font-size: 18px;
  }

  input {
    flex: 1;
    border: none;
    background: transparent;
    font-size: 14px;
    color: #2c2d2e;
    
    &::placeholder {
      color: #9ca3af;
    }
  }
`;

export const IconGroup = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  margin-left: auto;

  .icon-wrapper {
    position: relative;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f4f5f6;
    border-radius: 50%;
    font-size: 22px;
    color: #2c2d2e;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      background: #e5e5e5;
      transform: scale(1.1);
    }

    &:active {
      transform: scale(0.95);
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

export const NotificationDropdown = styled.div`
  position: absolute;
  top: 40px;
  right: 0;
  width: 350px;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  z-index: 100;

  .header {
    padding: 15px 20px;
    border-bottom: 1px solid #e5e5e5;
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
      font-size: 16px;
      font-weight: 600;
      color: #2c2d2e;
    }

    button {
      background: none;
      color: #00A046;
      font-size: 13px;
      font-weight: 500;

      &:hover {
        color: #008a3a;
      }
    }
  }

  .list {
    max-height: 400px;
    overflow-y: auto;
  }

  .item {
    padding: 15px 20px;
    border-bottom: 1px solid #f4f5f6;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: #f4f5f6;
    }

    &.read {
      opacity: 0.6;
    }

    p {
      font-size: 14px;
      margin-bottom: 5px;
      color: #2c2d2e;
    }

    span {
      font-size: 12px;
      color: #9ca3af;
    }
  }
`;
