import styled from 'styled-components';

export const GalleryContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const MainImage = styled.div`
  width: 100%;
  aspect-ratio: 1;
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    cursor: zoom-in;
    transition: transform 0.3s;

    &:hover {
      transform: scale(1.05);
    }
  }
`;

export const Thumbnails = styled.div`
  display: flex;
  gap: 15px;

  img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 12px;
    cursor: pointer;
    border: 3px solid transparent;
    transition: all 0.3s;

    &:hover {
      border-color: #667eea;
    }

    &.active {
      border-color: #667eea;
    }
  }
`;
