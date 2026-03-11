import styled from 'styled-components';

export const FooterContainer = styled.footer`
  background: white;
  border-top: 1px solid #e5e5e5;
  color: #2c2d2e;
  padding: 50px 50px 20px;
  margin-top: 80px;
`;

export const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const Column = styled.div`
  h3 {
    font-size: 18px;
    margin-bottom: 20px;
    font-weight: 600;
    color: #2c2d2e;
  }

  a, p {
    display: block;
    color: #9ca3af;
    margin-bottom: 12px;
    font-size: 14px;
    transition: color 0.3s;

    &:hover {
      color: #00A046;
    }
  }
`;

export const SocialIcons = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 15px;

  a {
    font-size: 24px;
    color: #9ca3af;
    transition: color 0.3s;

    &:hover {
      color: #00A046;
    }
  }
`;

export const Copyright = styled.div`
  border-top: 1px solid #e5e5e5;
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  p {
    font-size: 14px;
    color: #9ca3af;
  }
`;

export const PaymentIcons = styled.div`
  display: flex;
  gap: 15px;
  font-size: 32px;
  color: #9ca3af;
`;
