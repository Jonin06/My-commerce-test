import styled from 'styled-components';

export const TabsContainer = styled.div`
  background: white;
  border-radius: 0;
  padding: 0;
  margin-bottom: 80px;
`;

export const TabButtons = styled.div`
  display: flex;
  gap: 0;
  border-bottom: 1px solid rgba(44, 44, 44, 0.1);
  margin-bottom: 40px;

  button {
    padding: 20px 0;
    margin-right: 40px;
    background: none;
    border: none;
    font-size: 14px;
    font-weight: 400;
    color: #666;
    cursor: pointer;
    position: relative;
    transition: color 0.3s ease;
    text-transform: uppercase;
    letter-spacing: 0.5px;

    &.active {
      color: #2c2c2c;

      &::after {
        content: '';
        position: absolute;
        bottom: -1px;
        left: 0;
        right: 0;
        height: 1px;
        background: #2c2c2c;
      }
    }

    &:hover {
      color: #2c2c2c;
    }
  }
`;

export const TabContent = styled.div`
  h3 {
    font-size: 24px;
    margin-bottom: 20px;
    font-weight: 300;
    color: #2c2c2c;
  }

  p {
    line-height: 1.6;
    color: #666;
    margin-bottom: 20px;
    font-size: 16px;
    font-weight: 400;
  }

  table {
    width: 100%;
    border-collapse: collapse;

    tr {
      border-bottom: 1px solid rgba(44, 44, 44, 0.05);
    }

    td {
      padding: 20px 0;

      &:first-child {
        font-weight: 500;
        width: 200px;
        color: #2c2c2c;
      }

      &:last-child {
        color: #666;
      }
    }
  }

  .review {
    padding: 30px 0;
    background: transparent;
    border-radius: 0;
    margin-bottom: 20px;
    border-bottom: 1px solid rgba(44, 44, 44, 0.05);

    .header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 12px;
      
      strong {
        font-weight: 500;
        color: #2c2c2c;
      }
      
      div {
        display: flex;
        align-items: center;
        gap: 4px;
        color: #666;
        font-size: 14px;
      }
    }
  }

  .qa-item {
    padding: 30px 0;
    background: transparent;
    border-radius: 0;
    margin-bottom: 20px;
    border-bottom: 1px solid rgba(44, 44, 44, 0.05);

    strong {
      font-weight: 500;
      color: #2c2c2c;
    }

    p {
      margin-top: 12px;
    }
  }
`;