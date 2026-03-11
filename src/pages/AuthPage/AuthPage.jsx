import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../../store/slices/authSlice';
import { Container, Tabs, Tab, Form, Input, Button, Link } from './AuthPage.styles';

const AuthPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({ email: '', password: '', remember: false });
  const [registerData, setRegisterData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(login({ email: loginData.email, user_metadata: { name: 'David' } }));
    navigate('/');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      alert('Пароли не совпадают');
      return;
    }
    dispatch(login({ 
      email: registerData.email, 
      user_metadata: { 
        name: registerData.name, 
        phone: registerData.phone 
      } 
    }));
    navigate('/');
  };

  return (
    <Container>
      <div className="card">
        <h1>🛍️ Marketplace</h1>
        
        <Tabs>
          <Tab $active={activeTab === 'login'} onClick={() => setActiveTab('login')}>
            Вход
          </Tab>
          <Tab $active={activeTab === 'register'} onClick={() => setActiveTab('register')}>
            Регистрация
          </Tab>
        </Tabs>

        {activeTab === 'login' ? (
          <Form onSubmit={handleLogin}>
            <Input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              required
            />
            <Input
              type="password"
              placeholder="Пароль"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              required
            />
            
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
              <input
                type="checkbox"
                checked={loginData.remember}
                onChange={(e) => setLoginData({ ...loginData, remember: e.target.checked })}
              />
              Запомнить меня
            </label>

            <Button type="submit">Войти</Button>
            
            <Link href="#">Забыли пароль?</Link>
          </Form>
        ) : (
          <Form onSubmit={handleRegister}>
            <Input
              type="text"
              placeholder="Имя"
              value={registerData.name}
              onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
              required
            />
            <Input
              type="email"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
              required
            />
            <Input
              type="tel"
              placeholder="Телефон"
              value={registerData.phone}
              onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
              required
            />
            <Input
              type="password"
              placeholder="Пароль"
              value={registerData.password}
              onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
              required
            />
            <Input
              type="password"
              placeholder="Подтвердите пароль"
              value={registerData.confirmPassword}
              onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
              required
            />
            
            <Button type="submit">Зарегистрироваться</Button>
          </Form>
        )}
      </div>
    </Container>
  );
};

export default AuthPage;
