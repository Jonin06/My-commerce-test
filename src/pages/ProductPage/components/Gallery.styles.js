import styled from 'styled-components';

export const GalleryContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const MainImage = styled.div`
  width: 100%;
  aspect-ratio: 1;
  background: #fafafa;
  border-radius: 0;
  overflow: hidden;
  border: 1px solid rgba(44, 44, 44, 0.05);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    cursor: zoom-in;
    transition: transform 0.4s ease;

    &:hover {
      transform: scale(1.02);
    }
  }
`;

export const Thumbnails = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 4px;

  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 0;
    cursor: pointer;
    border: 1px solid rgba(44, 44, 44, 0.1);
    transition: all 0.3s ease;
    flex-shrink: 0;
    opacity: 0.7;

    &:hover {
      border-color: rgba(44, 44, 44, 0.3);
      opacity: 1;
    }

    &.active {
      border-color: #2c2c2c;
      opacity: 1;
    }
  }
`;