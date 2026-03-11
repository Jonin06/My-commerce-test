# Supabase Setup Guide

## 1. Создание проекта Supabase

1. Перейдите на [supabase.com](https://supabase.com)
2. Создайте аккаунт или войдите
3. Нажмите "New Project"
4. Заполните данные проекта:
   - Name: marketplace
   - Database Password: (создайте надежный пароль)
   - Region: выберите ближайший регион
5. Нажмите "Create new project"

## 2. Настройка базы данных

1. В панели Supabase перейдите в раздел "SQL Editor"
2. Создайте новый запрос
3. Скопируйте содержимое файла `supabase_schema.sql`
4. Вставьте в редактор и выполните запрос (Run)

Это создаст все необходимые таблицы:

- products (товары)
- cart_items (корзина)
- favorites (избранное)
- orders (заказы)
- order_items (позиции заказа)
- recently_viewed (недавно просмотренные)
- notifications (уведомления)

## 3. Получение API ключей

1. Перейдите в "Settings" → "API"
2. Скопируйте:
   - Project URL (URL вашего проекта)
   - anon/public key (публичный ключ)

## 4. Настройка переменных окружения

1. Создайте файл `.env` в корне проекта
2. Скопируйте содержимое из `.env.example`
3. Замените значения на ваши:

```env
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key
```

## 5. Установка зависимостей

```bash
npm install
```

## 6. Запуск приложения

```bash
npm start
```

## Структура базы данных

### Products (Товары)

- id, name, description, price, old_price, discount
- rating, reviews, image, category, badge, in_stock

### Cart Items (Корзина)

- user_id, product_id, quantity

### Favorites (Избранное)

- user_id, product_id

### Orders (Заказы)

- user_id, status, total, shipping_address
- delivery_method, payment_method, promo_code, discount

### Order Items (Позиции заказа)

- order_id, product_id, quantity, price

### Recently Viewed (Недавно просмотренные)

- user_id, product_id, viewed_at

### Notifications (Уведомления)

- user_id, type, message, read

## Безопасность (Row Level Security)

Все таблицы защищены RLS политиками:

- Пользователи видят только свои данные
- Товары доступны всем для чтения
- Операции с корзиной, избранным и заказами доступны только владельцу

## Аутентификация

Используется встроенная аутентификация Supabase:

- Email/Password регистрация
- Автоматическое управление сессиями
- Защищенные API запросы

## Тестовые данные

В схеме уже включены 10 тестовых товаров для демонстрации.
Вы можете добавить больше через SQL Editor или админ панель.

## Troubleshooting

### Ошибка подключения

- Проверьте правильность URL и ключа в `.env`
- Убедитесь, что файл `.env` находится в корне проекта
- Перезапустите сервер разработки

### Ошибки RLS

- Убедитесь, что пользователь авторизован
- Проверьте политики безопасности в Supabase Dashboard

### Ошибки при создании таблиц

- Убедитесь, что выполнили весь SQL скрипт
- Проверьте логи ошибок в SQL Editor
