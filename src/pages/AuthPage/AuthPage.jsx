import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../../store/slices/authSlice';
import { Container, Tabs, Tab, Form, Input, Button, Link } from './AuthPage.styles';

const AuthPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({ email: '', password: '', remember: false });
  const [registerData, setRegisterData] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log('🔐 Форма входа отправлена:', loginData);
    
    try {
      const result = await dispatch(loginUser({ 
        email: loginData.email, 
        password: loginData.password 
      })).unwrap();
      
      console.log('✅ Успешный вход, перенаправление...');
      navigate('/');
    } catch (error) {
      console.error('❌ Ошибка входа:', error);
      alert(`Ошибка входа: ${error}`);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    console.log('📝 Форма регистрации отправлена:', registerData);
    
    if (registerData.password !== registerData.confirmPassword) {
      alert('Пароли не совпадают');
      return;
    }
    
    if (registerData.password.length < 6) {
      alert('Пароль должен содержать минимум 6 символов');
      return;
    }
    
    try {
      const result = await dispatch(registerUser({ 
        name: registerData.name,
        email: registerData.email, 
        phone: registerData.phone,
        password: registerData.password 
      })).unwrap();
      
      console.log('✅ Успешная регистрация, перенаправление...');
      navigate('/');
    } catch (error) {
      console.error('❌ Ошибка регистрации:', error);
      alert(`Ошибка регистрации: ${error}`);
    }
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
            {error && (
              <div style={{ 
                color: 'red', 
                marginBottom: '16px', 
                padding: '8px', 
                backgroundColor: '#ffebee', 
                borderRadius: '4px',
                fontSize: '14px'
              }}>
                {error}
              </div>
            )}
            
            <Input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              required
              disabled={loading}
            />
            <Input
              type="password"
              placeholder="Пароль"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              required
              disabled={loading}
            />
            
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
              <input
                type="checkbox"
                checked={loginData.remember}
                onChange={(e) => setLoginData({ ...loginData, remember: e.target.checked })}
                disabled={loading}
              />
              Запомнить меня
            </label>

            <Button type="submit" disabled={loading}>
              {loading ? 'Вход...' : 'Войти'}
            </Button>
            
            <Link href="#">Забыли пароль?</Link>
          </Form>
        ) : (
          <Form onSubmit={handleRegister}>
            {error && (
              <div style={{ 
                color: 'red', 
                marginBottom: '16px', 
                padding: '8px', 
                backgroundColor: '#ffebee', 
                borderRadius: '4px',
                fontSize: '14px'
              }}>
                {error}
              </div>
            )}
            
            <Input
              type="text"
              placeholder="Имя"
              value={registerData.name}
              onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
              required
              disabled={loading}
            />
            <Input
              type="email"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
              required
              disabled={loading}
            />
            <Input
              type="tel"
              placeholder="Телефон"
              value={registerData.phone}
              onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
              required
              disabled={loading}
            />
            <Input
              type="password"
              placeholder="Пароль (минимум 6 символов)"
              value={registerData.password}
              onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
              required
              disabled={loading}
              minLength={6}
            />
            <Input
              type="password"
              placeholder="Подтвердите пароль"
              value={registerData.confirmPassword}
              onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
              required
              disabled={loading}
              minLength={6}
            />
            
            <Button type="submit" disabled={loading}>
              {loading ? 'Регистрация...' : 'Зарегистрироваться'}
            </Button>
          </Form>
        )}
      </div>
    </Container>
  );
};

export default AuthPage;
