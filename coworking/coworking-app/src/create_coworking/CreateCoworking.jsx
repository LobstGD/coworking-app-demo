import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreateCoworking.css';

const SvgIcons = {
  Building: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 21H5C4.44772 21 4 20.5523 4 20V11L10 6L16 11V20C16 20.5523 15.5523 21 15 21H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 21V16H14V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 9H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 13H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 9H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 13H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Image: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
      <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="2"/>
      <path d="M21 15L16 10L5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Camera: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M23 19C23 19.5304 22.7893 20.0391 22.4142 20.4142C22.0391 20.7893 21.5304 21 21 21H3C2.46957 21 1.96086 20.7893 1.58579 20.4142C1.21071 20.0391 1 19.5304 1 19V8C1 7.46957 1.21071 6.96086 1.58579 6.58579C1.96086 6.21071 2.46957 6 3 6H7L9 3H15L17 6H21C21.5304 6 22.0391 6.21071 22.4142 6.58579C22.7893 6.96086 23 7.46957 23 8V19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="2"/>
    </svg>
  ),
  Upload: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 8L12 3L7 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 3V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Close: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Plus: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
};

const CreateCoworking = () => {
  const [formData, setFormData] = useState({
    country: 'Россия',
    region: 'Москва',
    city: 'Москва',
    inn: '',
    abbreviation: '',
    name: '',
    fullName: '',
    legalAddress: '',
    actualAddress: '',
    phone: '', 
    fax: '',
    email: '',
    website: '',
    coworkingType: ''
  });

  const [logo, setLogo] = useState(null);
  const [logoFile, setLogoFile] = useState(null);
  const [mainImage, setMainImage] = useState(null);
  const [mainImageFile, setMainImageFile] = useState(null);
  const [galleryImages, setGalleryImages] = useState([null, null, null, null]);
  const [galleryFiles, setGalleryFiles] = useState([null, null, null, null]);
  const [tariffs, setTariffs] = useState([
    {
      id: 1,
      type: 'Незакрепленное место',
      name: '',
      price: 0,
      description: '',
      isActive: true
    }
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const cities = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань', 'Чебоксары'];
  const regions = ['Москва', 'Московская область', 'Ленинградская область', 'Новосибирская область', 'Свердловская область', 'Чувашская Республика'];
  const coworkingTypes = [
    'Швейные',
    'Бизнес',
    'Креативные',
    'Технологические',
    'Бьюти',
    'Тихие',
    'Производственные',
    'Студенческие',
    'Смешанные'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(URL.createObjectURL(file));
      setLogoFile(file);
    }
  };

  const handleMainImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMainImage(URL.createObjectURL(file));
      setMainImageFile(file);
    }
  };

  const handleGalleryImageUpload = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const newGalleryImages = [...galleryImages];
      const newGalleryFiles = [...galleryFiles];
      newGalleryImages[index] = URL.createObjectURL(file);
      newGalleryFiles[index] = file;
      setGalleryImages(newGalleryImages);
      setGalleryFiles(newGalleryFiles);
    }
  };

  const removeLogo = () => {
    setLogo(null);
    setLogoFile(null);
  };

  const removeMainImage = () => {
    setMainImage(null);
    setMainImageFile(null);
  };

  const removeGalleryImage = (index) => {
    const newGalleryImages = [...galleryImages];
    const newGalleryFiles = [...galleryFiles];
    newGalleryImages[index] = null;
    newGalleryFiles[index] = null;
    setGalleryImages(newGalleryImages);
    setGalleryFiles(newGalleryFiles);
  };

  const addTariff = () => {
    const newTariff = {
      id: Date.now(),
      type: 'Незакрепленное место',
      name: '',
      price: 0,
      description: '',
      isActive: true
    };
    setTariffs(prev => [...prev, newTariff]);
  };

  const removeTariff = (id) => {
    if (tariffs.length > 1) {
      setTariffs(prev => prev.filter(tariff => tariff.id !== id));
    } else {
      alert('Должен остаться хотя бы один тариф');
    }
  };

  const updateTariff = (id, field, value) => {
    setTariffs(prev => prev.map(tariff => 
      tariff.id === id ? { ...tariff, [field]: value } : tariff
    ));
  };

  const toggleTariffActive = (id) => {
    setTariffs(prev => prev.map(tariff => 
      tariff.id === id ? { ...tariff, isActive: !tariff.isActive } : tariff
    ));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const activeTariffs = tariffs.filter(t => t.isActive);
      if (activeTariffs.length === 0) {
        alert('Добавьте хотя бы один активный тариф');
        return;
      }

      for (let tariff of activeTariffs) {
        if (!tariff.name.trim() || !tariff.type.trim() || tariff.price <= 0) {
          alert('Заполните все обязательные поля для активных тарифов');
          return;
        }
      }

      const token = localStorage.getItem('jwtToken');
      if (!token) {
        alert('Необходимо авторизоваться');
        navigate('/login');
        return;
      }

      const formDataToSend = new FormData();

      formDataToSend.append('region', formData.region);
      formDataToSend.append('city', formData.city);
      formDataToSend.append('inn', formData.inn);
      formDataToSend.append('abbreviation', formData.abbreviation);
      formDataToSend.append('name', formData.name);
      formDataToSend.append('full_name', formData.fullName);
      formDataToSend.append('address', formData.actualAddress);
      formDataToSend.append('phone', formData.phone);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('site', formData.website);
      formDataToSend.append('type', formData.coworkingType);

      if (logoFile) formDataToSend.append('logo', logoFile);
      if (mainImageFile) formDataToSend.append('mainImage', mainImageFile);
      
      galleryFiles.forEach((file, index) => {
        if (file) formDataToSend.append(`galleryImage${index}`, file);
      });

      const coworkingResponse = await fetch('http://localhost:8080/coworking/create', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formDataToSend
      });

      if (!coworkingResponse.ok) {
        throw new Error(`Ошибка создания коворкинга: ${coworkingResponse.status}`);
      }

      const createdCoworking = await coworkingResponse.json();
      const coworkingId = createdCoworking.id;

      const tariffPromises = activeTariffs.map(async (tariff) => {
        const tariffData = {
          name: tariff.name,
          type: tariff.type,
          price: tariff.price.toString(),
          description: tariff.description || ''
        };

        const tariffResponse = await fetch(`http://localhost:8080/tariff/create/${coworkingId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(tariffData)
        });

        if (!tariffResponse.ok) {
          throw new Error(`Ошибка создания тарифа: ${tariffResponse.status}`);
        }

        return tariffResponse.json();
      });

      await Promise.all(tariffPromises);
      alert('Коворкинг успешно добавлен в каталог!');
      navigate('/created');

    } catch (error) {
      console.error('Ошибка при создании коворкинга:', error);
      alert(`Ошибка при создании коворкинга: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('Вы уверены, что хотите отменить создание коворкинга? Все несохраненные данные будут потеряны.')) {
      navigate(-1);
    }
  };

  return (
    <div className="create-coworking-container">
      <div className="create-coworking-header">
        <h1 className="create-coworking-title">Добавление в каталог</h1>
        <p className="create-coworking-subtitle">Заполните информацию о вашем коворкинге</p>
      </div>

      <form onSubmit={handleSubmit} className="coworking-form">
        <div className="form-section">
          <h2 className="section-title">Логотип компании</h2>
          <div className="logo-upload-section">
            <div className="logo-preview-container">
              {logo ? (
                <div className="logo-preview-with-actions">
                  <img src={logo} alt="Логотип" className="logo-preview" />
                  <button type="button" className="remove-image-btn" onClick={removeLogo}>
                    <SvgIcons.Close />
                  </button>
                </div>
              ) : (
                <div className="logo-upload-placeholder">
                  <div className="upload-icon"><SvgIcons.Building /></div>
                  <p className="upload-text">Логотип компании</p>
                  <p className="upload-hint">Рекомендуемый размер: 110×110px</p>
                </div>
              )}
            </div>
            <input type="file" id="logo-upload" accept="image/*" onChange={handleLogoUpload} className="file-input" />
            <label htmlFor="logo-upload" className="upload-label">
              <SvgIcons.Upload />
              {logo ? 'Заменить логотип' : 'Загрузить логотип'}
            </label>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Галерея изображений</h2>
          
          <div className="gallery-section">
            <h3 className="gallery-subtitle">Главное изображение</h3>
            <div className="main-image-upload">
              {mainImage ? (
                <div className="main-image-preview-with-actions">
                  <img src={mainImage} alt="Главное" className="main-image-preview" />
                  <button type="button" className="remove-image-btn" onClick={removeMainImage}>
                    <SvgIcons.Close />
                  </button>
                </div>
              ) : (
                <div className="main-image-upload-placeholder">
                  <div className="upload-icon"><SvgIcons.Image /></div>
                  <p className="upload-text">Главное изображение</p>
                  <p className="upload-hint">Рекомендуемый размер: 745×345px</p>
                </div>
              )}
              <input type="file" id="main-image-upload" accept="image/*" onChange={handleMainImageUpload} className="file-input" />
              <label htmlFor="main-image-upload" className="upload-label large">
                <SvgIcons.Upload />
                {mainImage ? 'Заменить изображение' : 'Загрузить главное изображение'}
              </label>
            </div>
          </div>

          <div className="gallery-section">
            <h3 className="gallery-subtitle">Дополнительные изображения</h3>
            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <div key={index} className="gallery-item-upload">
                  {image ? (
                    <div className="gallery-image-preview-with-actions">
                      <img src={image} alt={`Галерея ${index + 1}`} className="gallery-image-preview" />
                      <button type="button" className="remove-image-btn small" onClick={() => removeGalleryImage(index)}>
                        <SvgIcons.Close />
                      </button>
                    </div>
                  ) : (
                    <div className="gallery-upload-placeholder">
                      <div className="upload-icon"><SvgIcons.Camera /></div>
                      <p className="upload-text">Изобр. {index + 1}</p>
                    </div>
                  )}
                  <input type="file" id={`gallery-upload-${index}`} accept="image/*" onChange={(e) => handleGalleryImageUpload(index, e)} className="file-input" />
                  <label htmlFor={`gallery-upload-${index}`} className="upload-label small">
                    <SvgIcons.Upload />
                    {image ? 'Заменить' : 'Загрузить'}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Основная информация</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Страна</label>
              <input type="text" name="country" value={formData.country} onChange={handleChange} className="form-input" readOnly />
            </div>
            <div className="form-group">
              <label className="form-label">Регион</label>
              <select name="region" value={formData.region} onChange={handleChange} className="form-select">
                {regions.map(region => <option key={region} value={region}>{region}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Город</label>
              <select name="city" value={formData.city} onChange={handleChange} className="form-select">
                {cities.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">ИНН</label>
              <input type="text" name="inn" value={formData.inn} onChange={handleChange} className="form-input" placeholder="Введите ИНН" required />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Название организации</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Аббревиатура</label>
              <input type="text" name="abbreviation" value={formData.abbreviation} onChange={handleChange} className="form-input" placeholder="Введите аббревиатуру" required />
            </div>
            <div className="form-group full-width">
              <label className="form-label">Название</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-input" placeholder="Введите название коворкинга" required />
            </div>
            <div className="form-group full-width">
              <label className="form-label">Полное название</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="form-input" placeholder="Введите полное название" required />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Адреса</h2>
          <div className="form-grid">
            <div className="form-group full-width">
              <label className="form-label">Юридический адрес</label>
              <textarea name="legalAddress" value={formData.legalAddress} onChange={handleChange} className="form-textarea" placeholder="Введите юридический адрес" rows="3" />
            </div>
            <div className="form-group full-width">
              <label className="form-label">Фактический адрес *</label>
              <textarea name="actualAddress" value={formData.actualAddress} onChange={handleChange} className="form-textarea" placeholder="Введите фактический адрес" rows="3" required />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Контактная информация</h2>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Телефон *</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" placeholder="Введите телефон" required />
            </div>
            <div className="form-group">
              <label className="form-label">Факс</label>
              <input type="tel" name="fax" value={formData.fax} onChange={handleChange} className="form-input" placeholder="Введите факс" />
            </div>
            <div className="form-group">
              <label className="form-label">E-mail *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="form-input" placeholder="Введите e-mail" required />
            </div>
            <div className="form-group">
              <label className="form-label">Сайт</label>
              <input type="url" name="website" value={formData.website} onChange={handleChange} className="form-input" placeholder="Введите адрес сайта" />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Тип коворкинга</h2>
          <div className="form-grid">
            <div className="form-group full-width">
              <label className="form-label">Тип коворкинга *</label>
              <select name="coworkingType" value={formData.coworkingType} onChange={handleChange} className="form-select" required>
                <option value="">(пожалуйста, выберите)</option>
                {coworkingTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2 className="section-title">Тарифы</h2>
          <div className="tariffs-section">
            <div className="tariffs-header">
              <h3 className="tariffs-subtitle">Настройте тарифы для бронирования</h3>
              <p className="tariffs-description">Добавьте различные варианты размещения и услуг с ценами</p>
            </div>

            <div className="tariffs-list">
              {tariffs.map((tariff, index) => (
                <div key={tariff.id} className={`tariff-item ${tariff.isActive ? 'active' : 'inactive'}`}>
                  <div className="tariff-header">
                    <div className="tariff-number">Тариф #{index + 1}</div>
                    <div className="tariff-actions">
                      <button type="button" className={`status-toggle ${tariff.isActive ? 'active' : 'inactive'}`} onClick={() => toggleTariffActive(tariff.id)}>
                        {tariff.isActive ? 'Активен' : 'Неактивен'}
                      </button>
                      {tariffs.length > 1 && (
                        <button type="button" className="remove-tariff" onClick={() => removeTariff(tariff.id)}>
                          <SvgIcons.Close />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="tariff-form">
                    <div className="tariff-grid">
                      <div className="form-group">
                        <label className="form-label">Тип места *</label>
                        <select value={tariff.type} onChange={(e) => updateTariff(tariff.id, 'type', e.target.value)} className="form-select" disabled={!tariff.isActive} required>
                          <option value="Незакрепленное место">Незакрепленное место</option>
                          <option value="Закрепленное место">Закрепленное место</option>
                          <option value="Переговорная комната">Переговорная комната</option>
                          <option value="Кабинет">Кабинет</option>
                          <option value="Офис">Офис</option>
                          <option value="Event-пространство">Event-пространство</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Название тарифа *</label>
                        <input type="text" value={tariff.name} onChange={(e) => updateTariff(tariff.id, 'name', e.target.value)} className="form-input" placeholder="Например: SOK CLUB" disabled={!tariff.isActive} required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Цена (₽/час) *</label>
                        <input type="number" value={tariff.price} onChange={(e) => updateTariff(tariff.id, 'price', parseInt(e.target.value) || 0)} className="form-input" placeholder="490" min="0" disabled={!tariff.isActive} required />
                      </div>
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Описание тарифа</label>
                      <textarea value={tariff.description} onChange={(e) => updateTariff(tariff.id, 'description', e.target.value)} className="form-textarea" placeholder="Опишите что входит в тариф: Wi-Fi, кофе, принтер и т.д." rows="2" disabled={!tariff.isActive} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button type="button" className="add-tariff-btn" onClick={addTariff}>
              <SvgIcons.Plus />Добавить тариф
            </button>

            <div className="tariffs-info">
              <div className="info-icon">💡</div>
              <div className="info-text">
                <strong>Совет:</strong> Добавьте несколько тарифов для разных типов клиентов. Неактивные тарифы не будут отображаться на странице коворкинга.
              </div>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={handleCancel}>Отмена</button>
          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? 'Создание...' : 'Добавить в каталог'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateCoworking;