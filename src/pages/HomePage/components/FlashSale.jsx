import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import { useSelector } from 'react-redux';
import ProductCard from '../../../components/ProductCard/ProductCard';
import { Section, SectionHeader } from '../HomePage.styles';
import { FlashSaleContainer, Timer } from './FlashSale.styles';

const FlashSale = () => {
  const products = useSelector(state => state.products.items);
  const flashProducts = products.filter(p => p.discount > 30).slice(0, 10);

  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 30, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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
    <FlashSaleContainer>
      <SectionHeader>
        <h2>🔥 Flash Sale</h2>
        <Timer>
          <span>{String(timeLeft.hours).padStart(2, '0')}</span>:
          <span>{String(timeLeft.minutes).padStart(2, '0')}</span>:
          <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
        </Timer>
      </SectionHeader>
      <Slider {...settings}>
        {flashProducts.map(product => (
          <div key={product.id} style={{ padding: '0 10px' }}>
            <ProductCard product={product} />
          </div>
        ))}
      </Slider>
    </FlashSaleContainer>
  );
};

export default FlashSale;
