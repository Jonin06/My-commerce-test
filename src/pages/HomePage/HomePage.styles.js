import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
`;

export const Section = styled.section`
  margin: 60px 0;
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: #2c2d2e;
  }

  a {
    color: #00A046;
    font-weight: 500;
    font-size: 14px;
    transition: all 0.2s;

    &:hover {
      color: #008a3a;
    }
  }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;
  background: white;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  margin: 40px 0;

  .icon {
    font-size: 80px;
    margin-bottom: 20px;
    opacity: 0.5;
  }

  h2 {
    font-size: 24px;
    font-weight: 700;
    color: #2c2d2e;
    margin-bottom: 12px;
  }

  p {
    font-size: 16px;
    color: #9ca3af;
  }
`;
