import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck, FaArrowLeft } from 'react-icons/fa';
import { clearCartAsync } from '../../store/slices/cartSlice';
import { Container, Stepper, Step, Content, Form, FormSection, RadioOption, ConfirmationBox, ButtonGroup, Button, OrderSummary } from './CheckoutPage.styles';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.cart);
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    delivery: 'courier',
    payment: 'card',
  });

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryCost = formData.delivery === 'courier' ? 300 : formData.delivery === 'post' ? 200 : 0;
  const total = subtotal + deliveryCost;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsSubmitting(true);
      setTimeout(() => {
        dispatch(clearCartAsync());
        alert('Заказ успешно оформлен!');
        navigate('/');
      }, 1500);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Container
      as={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Оформление заказа
      </motion.h1>

      <Stepper
        as={motion.div}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {[
          { num: 1, label: 'Адрес' },
          { num: 2, label: 'Доставка' },
          { num: 3, label: 'Оплата' },
          { num: 4, label: 'Подтверждение' }
        ].map((step, index) => (
          <Step key={step.num} $active={currentStep >= step.num} $completed={currentStep > step.num}>
            <motion.div 
              className="number"
              animate={currentStep === step.num ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              {currentStep > step.num ? <FaCheck /> : step.num}
            </motion.div>
            <span>{step.label}</span>
          </Step>
        ))}
      </Stepper>

      <Content>
        <Form
          as={motion.form}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <FormSection
                as={motion.div}
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2>Адрес доставки</h2>
                <motion.input 
                  name="name" 
                  placeholder="ФИО" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.input 
                  name="phone" 
                  type="tel"
                  placeholder="Телефон" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  required
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.input 
                  name="email" 
                  type="email" 
                  placeholder="Email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.input 
                  name="address" 
                  placeholder="Улица, дом, квартира" 
                  value={formData.address} 
                  onChange={handleChange} 
                  required
                  whileFocus={{ scale: 1.01 }}
                />
                <motion.select
                  name="city" 
                  value={formData.city} 
                  onChange={handleChange} 
                  required
                  whileFocus={{ scale: 1.01 }}
                  style={{
                    width: '100%',
                    padding: '16px 18px',
                    border: '2px solid #e5e5e5',
                    borderRadius: '12px',
                    marginBottom: '16px',
                    fontSize: '16px',
                    color: formData.city ? '#2c2d2e' : '#9ca3af',
                    background: '#f9fafb',
                    fontWeight: '500',
                    cursor: 'pointer',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="">Выберите город</option>
                  <option value="Назрань">Назрань</option>
                  <option value="Магас">Магас</option>
                  <option value="Карабулак">Карабулак</option>
                  <option value="Малгобек">Малгобек</option>
                  <option value="Сунжа">Сунжа</option>
                  <option value="Орджоникидзевская">Орджоникидзевская</option>
                  <option value="Троицкая">Троицкая</option>
                  <option value="Алкун">Алкун</option>
                  <option value="Яндаре">Яндаре</option>
                  <option value="Нестеровская">Нестеровская</option>
                  <option value="Экажево">Экажево</option>
                  <option value="Али-Юрт">Али-Юрт</option>
                  <option value="Плиево">Плиево</option>
                  <option value="Барсуки">Барсуки</option>
                  <option value="Верхние Ачалуки">Верхние Ачалуки</option>
                  <option value="Нижние Ачалуки">Нижние Ачалуки</option>
                  <option value="Кантышево">Кантышево</option>
                  <option value="Галашки">Галашки</option>
                  <option value="Мужичи">Мужичи</option>
                  <option value="Сагопши">Сагопши</option>
                </motion.select>
              </FormSection>
            )}

            {currentStep === 2 && (
              <FormSection
                as={motion.div}
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2>Способ доставки</h2>
                <RadioOption 
                  as={motion.label}
                  $checked={formData.delivery === 'courier'}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <input type="radio" name="delivery" value="courier" checked={formData.delivery === 'courier'} onChange={handleChange} />
                  <div className="option-content">
                    <div className="option-title">Курьерская доставка</div>
                    <div className="option-subtitle">1-3 рабочих дня</div>
                  </div>
                  <div className="option-price">300₽</div>
                </RadioOption>
                <RadioOption 
                  as={motion.label}
                  $checked={formData.delivery === 'pickup'}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <input type="radio" name="delivery" value="pickup" checked={formData.delivery === 'pickup'} onChange={handleChange} />
                  <div className="option-content">
                    <div className="option-title">Самовывоз</div>
                    <div className="option-subtitle">Сегодня</div>
                  </div>
                  <div className="option-price">Бесплатно</div>
                </RadioOption>
                <RadioOption 
                  as={motion.label}
                  $checked={formData.delivery === 'post'}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <input type="radio" name="delivery" value="post" checked={formData.delivery === 'post'} onChange={handleChange} />
                  <div className="option-content">
                    <div className="option-title">Почта России</div>
                    <div className="option-subtitle">5-7 рабочих дней</div>
                  </div>
                  <div className="option-price">200₽</div>
                </RadioOption>
              </FormSection>
            )}

            {currentStep === 3 && (
              <FormSection
                as={motion.div}
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2>Способ оплаты</h2>
                <RadioOption 
                  as={motion.label}
                  $checked={formData.payment === 'card'}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <input type="radio" name="payment" value="card" checked={formData.payment === 'card'} onChange={handleChange} />
                  <div className="option-content">
                    <div className="option-title">Банковская карта</div>
                    <div className="option-subtitle">Visa, MasterCard, МИР</div>
                  </div>
                </RadioOption>
                <RadioOption 
                  as={motion.label}
                  $checked={formData.payment === 'cash'}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <input type="radio" name="payment" value="cash" checked={formData.payment === 'cash'} onChange={handleChange} />
                  <div className="option-content">
                    <div className="option-title">Наличными при получении</div>
                    <div className="option-subtitle">Оплата курьеру</div>
                  </div>
                </RadioOption>
              </FormSection>
            )}

            {currentStep === 4 && (
              <FormSection
                as={motion.div}
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2>Подтверждение заказа</h2>
                <ConfirmationBox>
                  <div className="info-row">
                    <span className="label">Получатель:</span>
                    <span className="value">{formData.name}</span>
                  </div>
                  <div className="info-row">
                    <span className="label">Телефон:</span>
                    <span className="value">{formData.phone}</span>
                  </div>
                  <div className="info-row">
                    <span className="label">Email:</span>
                    <span className="value">{formData.email}</span>
                  </div>
                  <div className="info-row">
                    <span className="label">Адрес:</span>
                    <span className="value">{formData.address}, {formData.city}</span>
                  </div>
                  <div className="info-row">
                    <span className="label">Доставка:</span>
                    <span className="value">
                      {formData.delivery === 'courier' ? 'Курьером (300₽)' : 
                       formData.delivery === 'pickup' ? 'Самовывоз (бесплатно)' : 
                       'Почта России (200₽)'}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="label">Оплата:</span>
                    <span className="value">
                      {formData.payment === 'card' ? 'Банковская карта' : 'Наличными при получении'}
                    </span>
                  </div>
                </ConfirmationBox>
              </FormSection>
            )}
          </AnimatePresence>

          <ButtonGroup>
            {currentStep > 1 && (
              <Button
                as={motion.button}
                type="button"
                className="secondary"
                onClick={() => setCurrentStep(currentStep - 1)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaArrowLeft style={{ marginRight: '8px' }} /> Назад
              </Button>
            )}
            <Button
              as={motion.button}
              type="submit"
              className="primary"
              disabled={isSubmitting}
              whileHover={!isSubmitting ? { scale: 1.02, y: -2 } : {}}
              whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              animate={isSubmitting ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.5, repeat: isSubmitting ? Infinity : 0 }}
            >
              {isSubmitting ? 'Оформление...' : currentStep === 4 ? 'Подтвердить заказ' : 'Далее'}
            </Button>
          </ButtonGroup>
        </Form>

        <OrderSummary
          as={motion.div}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2>Ваш заказ</h2>
          <div className="items-list">
            {items.map((item, index) => (
              <motion.div 
                key={item.id} 
                className="item"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
              >
                <img src={item.product.image || 'https://via.placeholder.com/60'} alt={item.product.name} />
                <div className="item-info">
                  <div className="item-name">{item.product.name}</div>
                  <div className="item-details">{item.quantity} шт.</div>
                  <div className="item-price">{item.product.price * item.quantity}₽</div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="summary-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="label">Товары:</span>
            <span className="value">{subtotal}₽</span>
          </motion.div>
          
          <motion.div 
            className="summary-line"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span className="label">Доставка:</span>
            <span className="value">{deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost}₽`}</span>
          </motion.div>
          
          <motion.div 
            className="summary-line total"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, type: "spring" }}
          >
            <span className="label">Итого:</span>
            <span className="value">{total}₽</span>
          </motion.div>
        </OrderSummary>
      </Content>
    </Container>
  );
};

export default CheckoutPage;
