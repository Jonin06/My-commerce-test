import styled from 'styled-components';

export const Container = styled.div`
  background: white;
  min-height: 100vh;
  padding: 20px;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
`;

export const Title = styled.h1`
  font-size: 28px;
  font-weight: 800;
  color: #1a1a1a;
  letter-spacing: -0.02em;
  margin: 0;
`;

export const ClearButton = styled.button`
  background: none;
  border: 1px solid rgba(0, 0, 0, 0.1);
  color: #1a1a1a;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 8px;
  
  &:hover {
    background: #f8f9fa;
    border-color: #00d084;
  }
`;

export const NotificationsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
`;

export const NotificationCard = styled.div`
  display: flex;
  align-items: flex-start;
  padding: 20px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  gap: 16px;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease;
  background: ${props => props.$unread ? '#f8f9fa' : 'transparent'};
  
  &:hover {
    background: #f8f9fa;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

export const UnreadDot = styled.div`
  position: absolute;
  left: -8px;
  top: 24px;
  width: 8px;
  height: 8px;
  background: #00d084;
  border-radius: 50%;
`;

export const IconWrapper = styled.div`
  width: 40px;
  height: 40px;
  background: ${props => props.$color}15;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  
  svg {
    color: ${props => props.$color};
  }
`;

export const NotificationContent = styled.div`
  flex: 1;
`;

export const NotificationTitle = styled.h3`
  font-size: 14px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 4px 0;
  letter-spacing: -0.01em;
`;

export const NotificationText = styled.p`
  font-size: 14px;
  color: #8e8e93;
  margin: 0 0 8px 0;
  line-height: 1.4;
`;

export const NotificationTime = styled.span`
  font-size: 12px;
  color: #8e8e93;
  font-weight: 500;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;
  
  h2 {
    font-size: 24px;
    font-weight: 800;
    color: #1a1a1a;
    margin-bottom: 16px;
    letter-spacing: -0.02em;
  }
  
  p {
    font-size: 16px;
    color: #8e8e93;
  }
`;