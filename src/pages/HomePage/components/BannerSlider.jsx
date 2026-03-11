import React from 'react';
import Slider from 'react-slick';
import { useNavigate } from 'react-router-dom';
import { banners } from '../../../utils/mockData';
import { SliderContainer, Slide } from './BannerSlider.styles';

const BannerSlider = () => {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    fade: true,
    cssEase: 'cubic-bezier(0.7, 0, 0.3, 1)',
  };

  return (
    <SliderContainer>
      <Slider {...settings}>
        {banners.map(banner => (
          <Slide key={banner.id} $background={banner.background}>
            <div className="content">
              <h1>{banner.title}</h1>
              <p>{banner.subtitle}</p>
              <button onClick={() => navigate(banner.link)}>{banner.cta}</button>
            </div>
          </Slide>
        ))}
      </Slider>
    </SliderContainer>
  );
};

export default BannerSlider;
