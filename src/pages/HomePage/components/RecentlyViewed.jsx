import React from 'react';
import { useSelector } from 'react-redux';
import Slider from 'react-slick';
import ProductCard from '../../../components/ProductCard/ProductCard';
import { Section, SectionHeader } from '../HomePage.styles';

const RecentlyViewed = () => {
  const recentlyViewed = useSelector(state => state.products.recentlyViewed);

  if (recentlyViewed.length === 0) return null;

  const settings = {
    dots: false,
    infinite: false,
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
        <h2>Недавно просмотренные</h2>
      </SectionHeader>
      <Slider {...settings}>
        {recentlyViewed.map(item => (
          <div key={item.id} style={{ padding: '0 10px' }}>
            <ProductCard product={item} />
          </div>
        ))}
      </Slider>
    </Section>
  );
};

export default RecentlyViewed;
