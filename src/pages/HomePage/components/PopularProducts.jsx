import React from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import { useSelector } from 'react-redux';
import ProductCard from '../../../components/ProductCard/ProductCard';
import { Section, SectionHeader } from '../HomePage.styles';

const PopularProducts = () => {
  const products = useSelector(state => state.products.items);
  const popularProducts = products.slice(0, 12);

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
        <h2>Популярные товары</h2>
        <Link to="/catalog">Смотреть все →</Link>
      </SectionHeader>
      <Slider {...settings}>
        {popularProducts.map(product => (
          <div key={product.id} style={{ padding: '0 10px' }}>
            <ProductCard product={product} />
          </div>
        ))}
      </Slider>
    </Section>
  );
};

export default PopularProducts;
