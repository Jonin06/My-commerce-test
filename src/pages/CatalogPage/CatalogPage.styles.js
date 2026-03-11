import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

export const Content = styled.div`
  display: flex;
  gap: 30px;
`;

export const Sidebar = styled.aside`
  width: 280px;
  flex-shrink: 0;

  @media (max-width: 992px) {
    display: none;
  }
`;

export const MainContent = styled.main`
  flex: 1;
`;

export const Toolbar = styled.div`
  background: white;
  border: 1px solid #e5e5e5;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;

  @media (max-width: 768px) {
    padding: 15px;
    flex-direction: column;
    align-items: stretch;

    > div:first-child {
      font-size: 14px;
      text-align: center;
    }

    > div:last-child {
      flex-direction: column;
      gap: 10px;
    }
  }
`;

export const ViewToggle = styled.div`
  display: flex;
  gap: 5px;

  @media (max-width: 768px) {
    display: none;
  }

  button {
    padding: 10px 15px;
    background: white;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    font-size: 18px;
    color: #9ca3af;
    transition: all 0.3s;

    &.active {
      background: #00A046;
      border-color: #00A046;
      color: white;
    }

    &:hover {
      background: #e8f5ee;
      border-color: #00A046;
      color: #00A046;
    }
  }
`;

export const SortSelect = styled.select`
  padding: 10px 15px;
  border: 1px solid #e5e5e5;
  background: white;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  color: #2c2d2e;

  @media (max-width: 768px) {
    width: 100%;
    font-size: 13px;
  }

  option {
    background: white;
    color: #2c2d2e;
  }

  &:focus {
    border-color: #00A046;
    box-shadow: 0 0 0 3px rgba(0, 160, 70, 0.1);
  }
`;

export const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: ${props => props.$viewMode === 'grid' ? 'repeat(auto-fill, minmax(250px, 1fr))' : '1fr'};
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
`;

export const Pagination = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 40px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    margin-top: 20px;
    gap: 5px;
  }

  button {
    padding: 10px 15px;
    background: white;
    border: 1px solid #e5e5e5;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    color: #2c2d2e;
    min-width: 40px;

    @media (max-width: 768px) {
      padding: 8px 12px;
      font-size: 13px;
      min-width: 35px;
    }

    &.active {
      background: #00A046;
      color: white;
      border-color: #00A046;
    }

    &:hover {
      border-color: #00A046;
      color: #00A046;
    }
  }
`;

export const FilterButton = styled.button`
  display: none;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: #00A046;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  @media (max-width: 992px) {
    display: flex;
  }

  &:hover {
    background: #008a3a;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 160, 70, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const FilterOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  animation: ${props => props.$show ? 'fadeIn' : 'fadeOut'} 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes fadeOut {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }
`;

export const FilterModal = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  animation: ${props => props.$show ? 'slideUp' : 'slideDown'} 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  @keyframes slideUp {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }

  @keyframes slideDown {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(100%);
    }
  }
`;

export const FilterModalContent = styled.div`
  background: white;
  border-radius: 20px 20px 0 0;
  max-height: 75vh;
  overflow-y: auto;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
  padding-bottom: 80px;

  /* Smooth scrolling */
  -webkit-overflow-scrolling: touch;
  
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f4f5f6;
  }

  &::-webkit-scrollbar-thumb {
    background: #00A046;
    border-radius: 3px;
  }
`;

export const FilterModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e5e5e5;
  position: sticky;
  top: 0;
  background: white;
  z-index: 1;
  border-radius: 20px 20px 0 0;

  h2 {
    font-size: 20px;
    color: #2c2d2e;
    margin: 0;
  }
`;

export const CloseButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f4f5f6;
  border: none;
  font-size: 20px;
  color: #2c2d2e;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: #e5e5e5;
    transform: rotate(90deg);
  }

  &:active {
    transform: rotate(90deg) scale(0.9);
  }
`;
