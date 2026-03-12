import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FaUser, FaShoppingBag, FaMapMarkerAlt, FaBell, FaLock } from 'react-icons/fa';
import { updateUserProfile, logout } from '../../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { Container, Sidebar, Content, Tab, Section } from './ProfilePage.styles';

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.user);
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    name: user?.user_metadata?.name || user?.email || 'User',
    email: user?.email || '',
    phone: user?.user_metadata?.phone || '',
  });

  const orders = [
    { id: 1, date: '2025-02-20', status: 'Доставлен', total: 5400 },
    { id: 2, date: '2025-02-15', status: 'В пути', total: 3200 },
    { id: 3, date: '2025-02-10', status: 'Обработка', total: 7800 },
  ];

  const handleSave = () => {
    dispatch(updateUserProfile(formData));
    alert('Данные сохранены');
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/auth');
  };

  return (
    <Container>
      <Sidebar>
        <Tab $active={activeTab === 'profile'} onClick={() => setActiveTab('profile')}>
          <FaUser /> Профиль
        </Tab>
        <Tab $active={activeTab === 'orders'} onClick={() => setActiveTab('orders')}>
          <FaShoppingBag /> Заказы
        </Tab>
        <Tab $active={activeTab === 'addresses'} onClick={() => setActiveTab('addresses')}>
          <FaMapMarkerAlt /> Адреса
        </Tab>
        <Tab $active={activeTab === 'notifications'} onClick={() => setActiveTab('notifications')}>
          <FaBell /> Уведомления
        </Tab>
        <Tab $active={activeTab === 'security'} onClick={() => setActiveTab('security')}>
          <FaLock /> Безопасность
        </Tab>
        <Tab onClick={handleLogout} style={{ marginTop: '20px', color: '#ff4757' }}>
          Выйти
        </Tab>
      </Sidebar>

      <Content>
        {activeTab === 'profile' && (
          <Section>
            <h2>Личные данные</h2>
            <div className="avatar-section">
              <div className="avatar">
                <FaUser />
              </div>
              <button>Изменить фото</button>
            </div>
            <div className="form">
              <label>
                Имя
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </label>
              <label>
                Телефон
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </label>
              <button className="save-btn" onClick={handleSave}>Сохранить изменения</button>
            </div>
          </Section>
        )}

        {activeTab === 'orders' && (
          <Section>
            <h2>История заказов</h2>
            <div className="orders">
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <span>Заказ #{order.id}</span>
                    <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                  <p>Дата: {order.date}</p>
                  <p className="total">Сумма: {order.total}₽</p>
                  <button>Подробнее</button>
                </div>
              ))}
            </div>
          </Section>
        )}

        {activeTab === 'addresses' && (
          <Section>
            <h2>Адреса доставки</h2>
            <div className="address-card">
              <h3>Основной адрес</h3>
              <p>г. Москва, ул. Ленина, д. 10, кв. 25</p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                <button>Редактировать</button>
                <button className="delete">Удалить</button>
              </div>
            </div>
            <button className="add-btn">+ Добавить новый адрес</button>
          </Section>
        )}

        {activeTab === 'notifications' && (
          <Section>
            <h2>Настройки уведомлений</h2>
            <label className="checkbox">
              <input type="checkbox" defaultChecked />
              <span>Email уведомления о заказах</span>
            </label>
            <label className="checkbox">
              <input type="checkbox" defaultChecked />
              <span>SMS уведомления</span>
            </label>
            <label className="checkbox">
              <input type="checkbox" />
              <span>Рекламные рассылки</span>
            </label>
          </Section>
        )}

        {activeTab === 'security' && (
          <Section>
            <h2>Безопасность</h2>
            <div className="form">
              <label>
                Текущий пароль
                <input type="password" />
              </label>
              <label>
                Новый пароль
                <input type="password" />
              </label>
              <label>
                Подтвердите пароль
                <input type="password" />
              </label>
              <button className="save-btn">Изменить пароль</button>
            </div>
          </Section>
        )}
      </Content>
    </Container>
  );
};

export default ProfilePage;
