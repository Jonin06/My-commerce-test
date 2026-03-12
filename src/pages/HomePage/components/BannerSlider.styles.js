import styled from 'styled-components';
import { motion } from 'framer-motion';

export const SliderContainer = styled.div`
  position: relative;
  margin: 0 0 60px;
  border-radius: 0;
  overflow: hidden;
  background: white;
  
  @media (max-width: 768px) {
    margin: 0 -20px 40px;
  }
`;

export const Slide = styled.div`
  height: 400px;
  background: ${props => props.$background || 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)'};
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  color: ${props => props.$textColor || '#2c2c2c'};

  .slide-image {
    position: absolute;
    right: 0;
    top: 0;
    width: 55%;
    height: 100%;
    z-index: 1;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.9;
      transition: transform 0.8s ease;
    }
    
    &::after {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.1) 100%);
      z-index: 2;
    }
  }

  @media (max-width: 768px) {
    height: 320px;
    
    .slide-image {
      width: 65%;
      
      &::after {
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.3) 100%);
      }
    }
  }
`;

export const SliderContent = styled.div`
  position: relative;
  z-index: 3;
  padding: 80px 60px;
  max-width: 50%;
  
  h1 {
    font-size: 42px;
    font-weight: 300;
    margin-bottom: 20px;
    letter-spacing: -0.5px;
    line-height: 1.1;
    color: inherit;
    font-family: 'Inter', sans-serif;
  }

  p {
    font-size: 18px;
    margin-bottom: 40px;
    opacity: 0.7;
    font-weight: 400;
    line-height: 1.6;
    max-width: 420px;
  }

  button {
    background: #2c2c2c;
    color: white;
    border: none;
    padding: 16px 40px;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: all 0.3s ease;
    border-radius: 0;
    position: relative;
    overflow: hidden;
    text-transform: none;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: #1a1a1a;
      transition: left 0.3s ease;
      z-index: -1;
    }

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 20px rgba(44, 44, 44, 0.2);
      
      &::before {
        left: 0;
      }
    }

    &:active {
      transform: translateY(0);
    }
  }

  @media (max-width: 768px) {
    padding: 40px 20px;
    max-width: 65%;

    h1 {
      font-size: 28px;
      margin-bottom: 16px;
      letter-spacing: -0.3px;
    }

    p {
      font-size: 16px;
      margin-bottom: 32px;
    }

    button {
      padding: 14px 32px;
      font-size: 13px;
    }
  }
`;

export const SliderNav = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 0 30px;
  z-index: 4;
  pointer-events: none;
`;

export const NavButton = styled(motion.button)`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(44, 44, 44, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  pointer-events: all;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);

  &:hover {
    background: rgba(255, 255, 255, 1);
    box-shadow: 0 6px 25px rgba(44, 44, 44, 0.15);
    transform: scale(1.05);
  }

  svg {
    color: #2c2c2c;
  }

  @media (max-width: 768px) {
    width: 44px;
    height: 44px;
    
    svg {
      width: 18px;
      height: 18px;
    }
  }
`;

export const DotsContainer = styled.div`
  position: absolute;
  bottom: 30px;
  left: 60px;
  display: flex;
  gap: 16px;
  z-index: 4;
  
  @media (max-width: 768px) {
    left: 20px;
    bottom: 20px;
    gap: 12px;
  }
`;

export const Dot = styled(motion.button)`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid rgba(44, 44, 44, 0.3);
  background: ${props => props.$active ? '#2c2c2c' : 'transparent'};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #2c2c2c;
    background: ${props => props.$active ? '#2c2c2c' : 'rgba(44, 44, 44, 0.1)'};
  }

  @media (max-width: 768px) {
    width: 8px;
    height: 8px;
  }
`;