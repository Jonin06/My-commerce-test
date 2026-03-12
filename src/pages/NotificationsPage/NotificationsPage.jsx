import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { FaBox, FaTag, FaTruck, FaStar, FaGift } from 'react-icons/fa';
import { markAsRead, markAllAsRead } from '../../store/slices/notificationsSlice';
import {
  Container,
  Header,
  Title,
  ClearButton,
  NotificationsList,
  NotificationCard,
  IconWrapper,
  NotificationContent,
  NotificationTitle,
  NotificationText,
  NotificationTime,
  UnreadDot,
  EmptyState
} from './NotificationsPage.styles';

const NotificationsPage = () => {
  const dispatch = useDispatch();
  const { items: notifications } = useSelector(state => state.notifications);

  // моковые уведомления если пусто
  const mockNotifications = [
    {
      id: 1,
      type: 'order',
      title: 'ЗАКАЗ ДОСТАВЛЕН',
      message: 'Ваш заказ #12345 успешно доставлен',
      time: '2 часа назад',
      read: false,
      icon: 'package'
    },
    {
      id: 2,
      type: 'discount',
      title: 'СКИДКА 20%',
      message: 'Специальное предложение на электронику',
      time: '5 часов назад',
      read: false,
      icon: 'tag'
    },
    {
      id: 3,
      type: 'shipping',
      title: 'ЗАКАЗ В ПУТИ',
      message: 'Ваш заказ #12344 отправлен курьером',
      time: '1 день назад',
      read: true,
      icon: 'truck'
    },
    {
      id: 4,
      type: 'review',
      title: 'ОСТАВЬТЕ ОТЗЫВ',
      message: 'Поделитесь мнением о покупке',
      time: '2 дня назад',
      read: true,
      icon: 'star'
    },
    {
      id: 5,
      type: 'promo',
      title: 'НОВАЯ АКЦИЯ',
      message: 'Бесплатная доставка при заказе от 1000₽',
      time: '3 дня назад',
      read: true,
      icon: 'gift'
    }
  ];

  const displayNotifications = notifications.length > 0 ? notifications : mockNotifications;
  const unreadCount = displayNotifications.filter(n => !n.read).length;

  const getIcon = (iconType) => {
    const iconProps = { size: 20 };
    switch (iconType) {
      case 'package': return <FaBox {...iconProps} />;
      case 'tag': return <FaTag {...iconProps} />;
      case 'truck': return <FaTruck {...iconProps} />;
      case 'star': return <FaStar {...iconProps} />;
      case 'gift': return <FaGift {...iconProps} />;
      default: return <FaBox {...iconProps} />;
    }
  };

  const getIconColor = (iconType) => {
    switch (iconType) {
      case 'package': return '#00ff41';
      case 'tag': return '#ff3b30';
      case 'truck': return '#007aff';
      case 'star': return '#ffb800';
      case 'gift': return '#ff9500';
      default: return '#00ff41';
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      dispatch(markAsRead(notification.id));
    }
  };

  if (displayNotifications.length === 0) {
    return (
      <Container>
        <Header>
          <Title>УВЕДОМЛЕНИЯ</Title>
        </Header>
        <EmptyState>
          <h2>НЕТ УВЕДОМЛЕНИЙ</h2>
          <p>Здесь будут появляться важные сообщения</p>
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Header>
        <Title>УВЕДОМЛЕНИЯ</Title>
        {unreadCount > 0 && (
          <ClearButton onClick={() => dispatch(markAllAsRead())}>
            ПРОЧИТАТЬ ВСЕ
          </ClearButton>
        )}
      </Header>

      <NotificationsList>
        {displayNotifications.map((notification, index) => (
          <NotificationCard
            key={notification.id}
            as={motion.div}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            $unread={!notification.read}
            onClick={() => handleNotificationClick(notification)}
          >
            {!notification.read && <UnreadDot />}
            
            <IconWrapper $color={getIconColor(notification.icon)}>
              {getIcon(notification.icon)}
            </IconWrapper>

            <NotificationContent>
              <NotificationTitle>{notification.title}</NotificationTitle>
              <NotificationText>{notification.message}</NotificationText>
              <NotificationTime>{notification.time}</NotificationTime>
            </NotificationContent>
          </NotificationCard>
        ))}
      </NotificationsList>
    </Container>
  );
};

export default NotificationsPage;