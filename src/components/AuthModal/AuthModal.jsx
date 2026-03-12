import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser } from '../../store/slices/authSlice';
import {
  ModalOverlay,
  ModalContainer,
  CloseButton,
  Title,
  Form,
  InputGroup,
  Input,
  Label,
  SubmitButton,
  SocialButtons,
  SocialButton,
  ToggleText,
  ToggleLink
} from './AuthModal.styles';

const AuthModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector(state => state.auth);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('📝 AuthModal: Отправка формы', isLogin ? 'вход' : 'регистрация');
    
    try {
      if (isLogin) {
        await dispatch(loginUser({ 
          email: formData.email, 
          password: formData.password 
        })).unwrap();
        console.log('✅ AuthModal: Успешный вход');
      } else {
        if (formData.password !== formData.confirmPassword) {
          alert('Пароли не совпадают');
          return;
        }
        
        if (formData.password.length < 6) {
          alert('Пароль должен содержать минимум 6 символов');
          return;
        }
        
        await dispatch(registerUser({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        })).unwrap();
        console.log('✅ AuthModal: Успешная регистрация');
      }
      
      onClose();
    } catch (error) {
      console.error('❌ AuthModal: Ошибка:', error);
      alert(`Ошибка: ${error}`);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <ModalOverlay
          as={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <ModalContainer
            as={motion.div}
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            <CloseButton onClick={onClose}>
              <FaTimes />
            </CloseButton>

            <Title>{isLogin ? 'ВХОД' : 'РЕГИСТРАЦИЯ'}</Title>

            {error && (
              <div style={{ 
                color: 'red', 
                marginBottom: '16px', 
                padding: '8px', 
                backgroundColor: '#ffebee', 
                borderRadius: '4px',
                fontSize: '14px',
                textAlign: 'center'
              }}>
                {error}
              </div>
            )}

            <Form onSubmit={handleSubmit}>
              {!isLogin && (
                <InputGroup>
                  <Label>ИМЯ</Label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required={!isLogin}
                    disabled={loading}
                  />
                </InputGroup>
              )}

              <InputGroup>
                <Label>EMAIL</Label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </InputGroup>

              {!isLogin && (
                <InputGroup>
                  <Label>ТЕЛЕФОН</Label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+7 999 123 45 67"
                    disabled={loading}
                  />
                </InputGroup>
              )}

              <InputGroup>
                <Label>ПАРОЛЬ</Label>
                <Input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  minLength={6}
                  placeholder={isLogin ? '' : 'Минимум 6 символов'}
                />
              </InputGroup>

              {!isLogin && (
                <InputGroup>
                  <Label>ПОДТВЕРДИТЕ ПАРОЛЬ</Label>
                  <Input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required={!isLogin}
                    disabled={loading}
                    minLength={6}
                  />
                </InputGroup>
              )}

              <SubmitButton type="submit" disabled={loading}>
                {loading 
                  ? (isLogin ? 'ВХОД...' : 'СОЗДАНИЕ...') 
                  : (isLogin ? 'ВОЙТИ' : 'СОЗДАТЬ АККАУНТ')
                }
              </SubmitButton>
            </Form>

            <SocialButtons>
              <SocialButton>
                <span>🍎</span>
                Войти через Apple
              </SocialButton>
              <SocialButton>
                <span>G</span>
                Войти через Google
              </SocialButton>
            </SocialButtons>

            <ToggleText>
              {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}
              <ToggleLink onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Зарегистрироваться' : 'Войти'}
              </ToggleLink>
            </ToggleText>
          </ModalContainer>
        </ModalOverlay>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;