import React, { useState } from 'react';
import { GalleryContainer, MainImage, Thumbnails } from './Gallery.styles';

const Gallery = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <GalleryContainer>
      <MainImage>
        <img src={images[selectedImage]} alt="Product" />
      </MainImage>
      <Thumbnails>
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Thumbnail ${index + 1}`}
            className={selectedImage === index ? 'active' : ''}
            onClick={() => setSelectedImage(index)}
          />
        ))}
      </Thumbnails>
    </GalleryContainer>
  );
};

export default Gallery;
