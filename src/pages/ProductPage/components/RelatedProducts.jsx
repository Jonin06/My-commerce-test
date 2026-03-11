import React from 'react';
import Slider from 'react-slick';
import { products } from '../../../utils/mockData';
import ProductCard from '../../../components/ProductCard/ProductCard';
import { Section, SectionHeader } from '../../HomePage/HomePage.styles';

const RelatedProducts = ({ currentProductId, category }) => {
  const relatedProducts = products
    .filter(p => p.category === category && p.id !== currentProductId)
    .slice(0, 10);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 4 } },
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <Section>
      <SectionHeader>
        <h2>Похожие товары</h2>
      </SectionHeader>
      <Slider {...settings}>
        {relatedProducts.map(product => (
          <div key={product.id} style={{ padding: '0 10px' }}>
            <ProductCard product={product} />
          </div>
        ))}
      </Slider>
    </Section>
  );
};

export default RelatedProducts;
