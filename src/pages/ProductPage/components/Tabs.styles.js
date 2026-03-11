import styled from 'styled-components';

export const TabsContainer = styled.div`
  background: white;
  border-radius: 16px;
  padding: 30px;
  margin-bottom: 60px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
`;

export const TabButtons = styled.div`
  display: flex;
  gap: 10px;
  border-bottom: 2px solid #eee;
  margin-bottom: 30px;

  button {
    padding: 15px 30px;
    background: none;
    border: none;
    font-size: 16px;
    font-weight: 600;
    color: #666;
    cursor: pointer;
    position: relative;
    transition: color 0.3s;

    &.active {
      color: #667eea;

      &::after {
        content: '';
        position: absolute;
        bottom: -2px;
        left: 0;
        right: 0;
        height: 2px;
        background: #667eea;
      }
    }

    &:hover {
      color: #667eea;
    }
  }
`;

export const TabContent = styled.div`
  h3 {
    font-size: 20px;
    margin-bottom: 15px;
  }

  p {
    line-height: 1.8;
    color: #666;
    margin-bottom: 15px;
  }

  table {
    width: 100%;
    border-collapse: collapse;

    tr {
      border-bottom: 1px solid #eee;
    }

    td {
      padding: 15px 10px;

      &:first-child {
        font-weight: 600;
        width: 200px;
      }
    }
  }

  .review {
    padding: 20px;
    background: #f9f9f9;
    border-radius: 12px;
    margin-bottom: 15px;

    .header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
    }
  }

  .qa-item {
    padding: 20px;
    background: #f9f9f9;
    border-radius: 12px;
    margin-bottom: 15px;

    p {
      margin-top: 10px;
    }
  }
`;
