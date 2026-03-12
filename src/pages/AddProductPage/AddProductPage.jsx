import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCamera, FaArrowLeft, FaCheck } from 'react-icons/fa';
import { addProductAsync } from '../../store/slices/productsSlice';
import { Container, Form, ImageUpload, Input, TextArea, Select, Button, BackButton } from './AddProductPage.styles';
import { categories } from '../../utils/mockData';

const AddProductPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    oldPrice: '',
    category: '',
    description: '',
    images: [],
  });

  const [imagePreviews, setImagePreviews] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleImageChange = (e) => {
    const selectedFiles = e.target.files;
    const filesArray = Array.from(selectedFiles);
    
    // проверяем количество
    const currentCount = imagePreviews.length;
    const newCount = filesArray.length;
    const totalCount = currentCount + newCount;
    
    if (totalCount > 5) {
      alert('Максимум 5 фотографий');
      return;
    }

    // обрабатываем каждый файл
    for(let i = 0; i < filesArray.length; i++) {
      const file = filesArray[i];
      const reader = new FileReader();
      
      reader.onloadend = function() {
        const result = reader.result;
        
        // добавляем превью
        setImagePreviews(function(prev) {
          const newPreviews = [...prev, result];
          return newPreviews;
        });
        
        // добавляем в форму
        setFormData(function(prev) {
          const currentImages = prev.images;
          const newImages = [...currentImages, result];
          return { ...prev, images: newImages };
        });
      };
      
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index) => {
    // удаляем из превью
    setImagePreviews(function(prev) {
      const filtered = prev.filter(function(item, i) {
        if(i !== index) {
          return true;
        } else {
          return false;
        }
      });
      return filtered;
    });
    
    // удаляем из формы
    setFormData(function(prev) {
      const filteredImages = prev.images.filter(function(item, i) {
        if(i !== index) {
          return true;
        }
        return false;
      });
      return { ...prev, images: filteredImages };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // проверяем пользователя
    if (!user) {
      alert('Войдите в аккаунт для добавления товара');
      navigate('/auth');
      return;
    }

    setIsSubmitting(true);

    // подготавливаем данные
    const productName = formData.name;
    const productPrice = parseInt(formData.price);
    const productOldPrice = formData.oldPrice ? parseInt(formData.oldPrice) : null;
    const productCategory = formData.category;
    const productDescription = formData.description;
    
    // обрабатываем изображения
    let mainImage = '';
    let allImages = [];
    
    if(formData.images.length > 0) {
      mainImage = formData.images[0];
      allImages = formData.images;
    } else {
      mainImage = 'https://via.placeholder.com/300x300?text=No+Image';
      allImages = ['https://via.placeholder.com/300x300?text=No+Image'];
    }
    
    // считаем скидку
    let discountPercent = 0;
    if(productOldPrice) {
      const difference = productOldPrice - productPrice;
      const percent = (difference / productOldPrice) * 100;
      discountPercent = Math.round(percent);
    }

    const newProduct = {
      name: productName,
      price: productPrice,
      oldPrice: productOldPrice,
      category: productCategory,
      description: productDescription,
      image: mainImage,
      images: allImages,
      discount: discountPercent,
    };

    dispatch(addProductAsync(newProduct));
    
    // задержка для эффекта
    setTimeout(function() {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      setTimeout(function() {
        navigate('/');
      }, 1500);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Container
      as={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <BackButton
        as={motion.button}
        onClick={() => navigate(-1)}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: -5 }}
        whileTap={{ scale: 0.95 }}
      >
        <FaArrowLeft /> Назад
      </BackButton>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        Добавить товар
      </motion.h1>

      <Form
        as={motion.form}
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <ImageUpload
          as={motion.div}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <input
            type="file"
            id="image"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            style={{ display: 'none' }}
          />
          <label htmlFor="image">
            <AnimatePresence mode="wait">
              {imagePreviews.length > 0 ? (
                <motion.div
                  key="previews"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', 
                    gap: '10px',
                    padding: '10px'
                  }}
                >
                  {imagePreviews.map((preview, index) => (
                    <motion.div
                      key={index}
                      style={{ position: 'relative' }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <img 
                        src={preview} 
                        alt={`Preview ${index + 1}`}
                        style={{ 
                          width: '100%', 
                          height: '100px', 
                          objectFit: 'cover', 
                          borderRadius: '8px' 
                        }}
                      />
                      <motion.button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          removeImage(index);
                        }}
                        style={{
                          position: 'absolute',
                          top: '5px',
                          right: '5px',
                          background: 'rgba(255, 71, 87, 0.9)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '50%',
                          width: '24px',
                          height: '24px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '14px',
                          fontWeight: 'bold'
                        }}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        ×
                      </motion.button>
                    </motion.div>
                  ))}
                  {imagePreviews.length < 5 && (
                    <motion.div
                      style={{
                        height: '100px',
                        border: '2px dashed #e5e5e5',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#9ca3af',
                        fontSize: '24px',
                        cursor: 'pointer'
                      }}
                      whileHover={{ borderColor: '#00A046', color: '#00A046' }}
                    >
                      +
                    </motion.div>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  className="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <FaCamera />
                  </motion.div>
                  <span>Добавить фото (до 5 шт.)</span>
                </motion.div>
              )}
            </AnimatePresence>
          </label>
        </ImageUpload>

        <Input
          as={motion.input}
          type="text"
          name="name"
          placeholder="Название товара"
          value={formData.name}
          onChange={handleChange}
          required
          whileFocus={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        />

        <TextArea
          as={motion.textarea}
          name="description"
          placeholder="Описание товара"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          required
          whileFocus={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        />

        <Select
          as={motion.select}
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          whileFocus={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <option value="">Выберите категорию</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </Select>

        <Input
          as={motion.input}
          type="number"
          name="price"
          placeholder="Цена (₽)"
          value={formData.price}
          onChange={handleChange}
          required
          whileFocus={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        />

        <Input
          as={motion.input}
          type="number"
          name="oldPrice"
          placeholder="Старая цена (необязательно)"
          value={formData.oldPrice}
          onChange={handleChange}
          whileFocus={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        />

        <Button
          as={motion.button}
          type="submit"
          disabled={isSubmitting || showSuccess}
          whileHover={!isSubmitting && !showSuccess ? { scale: 1.02, y: -2 } : {}}
          whileTap={!isSubmitting && !showSuccess ? { scale: 0.98 } : {}}
          animate={isSubmitting ? { scale: [1, 1.05, 1] } : {}}
          transition={{ duration: 0.5, repeat: isSubmitting ? Infinity : 0 }}
        >
          <AnimatePresence mode="wait">
            {showSuccess ? (
              <motion.span
                key="success"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <FaCheck /> Товар добавлен!
              </motion.span>
            ) : isSubmitting ? (
              <motion.span
                key="submitting"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Публикация...
              </motion.span>
            ) : (
              <motion.span
                key="default"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Опубликовать товар
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </Form>
    </Container>
  );
};

export default AddProductPage;
