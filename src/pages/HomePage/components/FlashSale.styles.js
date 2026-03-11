import styled from 'styled-components';

export const FlashSaleContainer = styled.section`
  background: linear-gradient(135deg, #ff6b6b 0%, #ff8e53 100%);
  padding: 50px;
  border-radius: 32px;
  margin: 60px 0;
  color: white;
  box-shadow: 0 12px 50px rgba(255, 107, 107, 0.25);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
    border-radius: 50%;
  }

  h2 {
    color: white;
    position: relative;
    z-index: 1;
  }
`;

export const Timer = styled.div`
  display: flex;
  gap: 8px;
  font-size: 36px;
  font-weight: 800;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

  span {
    background: rgba(255, 255, 255, 0.25);
    backdrop-filter: blur(10px);
    padding: 12px 18px;
    border-radius: 16px;
    min-width: 70px;
    text-align: center;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }
`;
