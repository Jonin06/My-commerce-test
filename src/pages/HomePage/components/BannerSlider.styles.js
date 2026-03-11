import styled from 'styled-components';

export const SliderContainer = styled.div`
  margin: 20px 0 40px;
  border-radius: 12px;
  overflow: hidden;

  .slick-dots {
    bottom: 20px;
    display: flex !important;
    justify-content: center;
    align-items: center;
    gap: 8px;

    li {
      margin: 0;
      width: auto;
      height: auto;
    }

    li button {
      width: 10px;
      height: 10px;
      padding: 0;
    }

    li button:before {
      content: '';
      width: 10px;
      height: 10px;
      background: rgba(255, 255, 255, 0.4);
      border-radius: 50%;
      display: block;
      transition: all 0.3s ease;
      opacity: 1;
    }

    li.slick-active button:before {
      width: 28px;
      height: 10px;
      border-radius: 5px;
      background: white;
      animation: dotPulse 0.5s ease;
    }

    li:hover button:before {
      background: rgba(255, 255, 255, 0.7);
      transform: scale(1.2);
    }
  }

  @keyframes dotPulse {
    0% {
      transform: scale(0.8);
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }

  .slick-arrow {
    display: none !important;
  }
`;

export const Slide = styled.div`
  height: 350px;
  background: ${props => props.$background || 'linear-gradient(135deg, #00A046 0%, #008a3a 100%)'};
  display: flex !important;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
    animation: shimmer 3s ease-in-out infinite;
  }

  @keyframes shimmer {
    0%, 100% {
      opacity: 0.3;
      transform: translateX(-10%);
    }
    50% {
      opacity: 0.6;
      transform: translateX(10%);
    }
  }

  .content {
    padding: 40px;
    position: relative;
    z-index: 1;
    animation: slideUp 0.8s ease-out;

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    h1 {
      font-size: 36px;
      margin-bottom: 16px;
      font-weight: 700;
      color: white;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    }

    p {
      font-size: 16px;
      margin-bottom: 24px;
      color: rgba(255, 255, 255, 0.95);
      text-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
    }

    button {
      background: white;
      color: #00A046;
      padding: 14px 36px;
      border-radius: 8px;
      font-size: 15px;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);

      &:hover {
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
      }

      &:active {
        transform: translateY(0) scale(1);
      }
    }
  }

  @media (max-width: 768px) {
    height: 280px;

    .content {
      padding: 30px 20px;

      h1 {
        font-size: 28px;
      }

      p {
        font-size: 14px;
      }
    }
  }
`;
