import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { TabsContainer, TabButtons, TabContent } from './Tabs.styles';

const Tabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('description');

  return (
    <TabsContainer>
      <TabButtons>
        <button className={activeTab === 'description' ? 'active' : ''} onClick={() => setActiveTab('description')}>
          Описание
        </button>
        <button className={activeTab === 'specs' ? 'active' : ''} onClick={() => setActiveTab('specs')}>
          Характеристики
        </button>
        <button className={activeTab === 'reviews' ? 'active' : ''} onClick={() => setActiveTab('reviews')}>
          Отзывы ({product.reviews})
        </button>
        <button className={activeTab === 'qa' ? 'active' : ''} onClick={() => setActiveTab('qa')}>
          Вопросы и ответы
        </button>
      </TabButtons>

      <TabContent>
        {activeTab === 'description' && (
          <div>
            <h3>Полное описание</h3>
            <p>{product.description}</p>
            <p>Этот товар отличается высоким качеством и надежностью. Идеально подходит для повседневного использования.</p>
          </div>
        )}

        {activeTab === 'specs' && (
          <table>
            <tbody>
              <tr><td>Бренд</td><td>Premium Brand</td></tr>
              <tr><td>Материал</td><td>Высококачественный</td></tr>
              <tr><td>Страна производства</td><td>Россия</td></tr>
              <tr><td>Гарантия</td><td>12 месяцев</td></tr>
            </tbody>
          </table>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="review">
              <div className="header">
                <strong>Иван Петров</strong>
                <div><FaStar color="#ffc107" /> 5.0</div>
              </div>
              <p>Отличный товар! Полностью соответствует описанию.</p>
            </div>
            <div className="review">
              <div className="header">
                <strong>Мария Сидорова</strong>
                <div><FaStar color="#ffc107" /> 4.5</div>
              </div>
              <p>Хорошее качество, быстрая доставка.</p>
            </div>
          </div>
        )}

        {activeTab === 'qa' && (
          <div>
            <div className="qa-item">
              <strong>Вопрос:</strong> Есть ли в наличии?
              <p><strong>Ответ:</strong> Да, товар в наличии.</p>
            </div>
          </div>
        )}
      </TabContent>
    </TabsContainer>
  );
};

export default Tabs;
