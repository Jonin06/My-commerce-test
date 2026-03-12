import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { SliderContainer, Slide, SliderContent, SliderNav, NavButton, DotsContainer, Dot } from './BannerSlider.styles';

const BannerSlider = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Gold Apple style banners - чистый минималистичный дизайн
  const goldAppleBanners = [
    {
      id: 1,
      title: 'Новые поступления',
      subtitle: 'Откройте для себя лучшие товары от проверенных продавцов',
      cta: 'Смотреть каталог',
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
      textColor: '#2c2c2c',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=500&fit=crop&crop=center&auto=format&q=80',
      link: '/catalog'
    },
    {
      id: 2,
      title: 'Эксклюзивные предложения',
      subtitle: 'Уникальные товары, которые вы не найдете больше нигде',
      cta: 'Посмотреть',
      background: 'linear-gradient(135deg, #fefefe 0%, #f5f6f7 100%)',
      textColor: '#2c2c2c',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=500&fit=crop&crop=center&auto=format&q=80',
      link: '/catalog'
    },
    {
      id: 3,
      title: 'Персональный сервис',
      subtitle: 'Индивидуальный подход к каждому покупателю',
      cta: 'Узнать больше',
      background: 'linear-gradient(135deg, #ffffff 0%, #f7f8f9 100%)',
      textColor: '#2c2c2c',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop&crop=center&auto=format&q=80',
      link: '/catalog'
    },
    {
      id: 4,
      title: 'Специальные цены',
      subtitle: 'Выгодные предложения на популярные товары',
      cta: 'Выбрать',
      background: 'linear-gradient(135deg, #fdfdfd 0%, #f4f5f6 100%)',
      textColor: '#2c2c2c',
      image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&h=500&fit=crop&crop=center&auto=format&q=80',
      link: '/catalog'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % goldAppleBanners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [goldAppleBanners.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % goldAppleBanners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + goldAppleBanners.length) % goldAppleBanners.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <SliderContainer>
      <AnimatePresence mode="wait">
        <Slide
          key={currentSlide}
          as={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          $background={goldAppleBanners[currentSlide].background}
          $textColor={goldAppleBanners[currentSlide].textColor}
        >
          <div className="slide-image">
            <img 
              src={goldAppleBanners[currentSlide].image} 
              alt={goldAppleBanners[currentSlide].title}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
          
          <SliderContent
            as={motion.div}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {goldAppleBanners[currentSlide].title}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {goldAppleBanners[currentSlide].subtitle}
            </motion.p>
            
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              onClick={() => navigate(goldAppleBanners[currentSlide].link)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {goldAppleBanners[currentSlide].cta}
            </motion.button>
          </SliderContent>
        </Slide>
      </AnimatePresence>

      <SliderNav>
        <NavButton onClick={prevSlide} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <FiChevronLeft size={20} />
        </NavButton>
        <NavButton onClick={nextSlide} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <FiChevronRight size={20} />
        </NavButton>
      </SliderNav>

      <DotsContainer>
        {goldAppleBanners.map((_, index) => (
          <Dot
            key={index}
            $active={index === currentSlide}
            onClick={() => goToSlide(index)}
            as={motion.button}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </DotsContainer>
    </SliderContainer>
  );
};

export default BannerSlider;
