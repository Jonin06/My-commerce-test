import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaCcVisa, FaCcMastercard } from 'react-icons/fa';
import { FooterContainer, FooterContent, Column, SocialIcons, PaymentIcons, Copyright } from './Footer.styles';

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <Column>
          <h3>О компании</h3>
          <Link to="/about">О нас</Link>
          <Link to="/career">Карьера</Link>
          <Link to="/blog">Блог</Link>
          <Link to="/contacts">Контакты</Link>
        </Column>

        <Column>
          <h3>Покупателям</h3>
          <Link to="/how-to-order">Как заказать</Link>
          <Link to="/delivery">Доставка</Link>
          <Link to="/return">Возврат</Link>
          <Link to="/faq">FAQ</Link>
        </Column>

        <Column>
          <h3>Продавцам</h3>
          <Link to="/start-selling">Начать продавать</Link>
          <Link to="/rules">Правила</Link>
          <Link to="/commissions">Комиссии</Link>
        </Column>

        <Column>
          <h3>Связаться</h3>
          <p>📞 8 (800) 555-35-35</p>
          <p>✉️ support@marketplace.ru</p>
          <SocialIcons>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaYoutube /></a>
          </SocialIcons>
        </Column>
      </FooterContent>

      <Copyright>
        <p>© 2025 Marketplace. Все права защищены.</p>
        <PaymentIcons>
          <FaCcVisa />
          <FaCcMastercard />
        </PaymentIcons>
      </Copyright>
    </FooterContainer>
  );
};

export default Footer;
