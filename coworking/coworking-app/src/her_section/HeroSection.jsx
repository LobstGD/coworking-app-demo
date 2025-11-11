import React, { useState } from 'react';
import './HeroSection.css';
import { useNavigate } from 'react-router-dom';

const BusinessIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

const CreativeIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
    <line x1="9" y1="9" x2="9.01" y2="9"></line>
    <line x1="15" y1="9" x2="15.01" y2="9"></line>
  </svg>
);

const BeautyIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const TechIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
    <line x1="8" y1="21" x2="16" y2="21"></line>
    <line x1="12" y1="17" x2="12" y2="21"></line>
  </svg>
);

const QuietIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="23"></line>
    <line x1="8" y1="23" x2="16" y2="23"></line>
  </svg>
);

const HeroSection = () => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const navigate = useNavigate();

  const cities = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань'];
  const coworkingTypes = [
    { value: 'business', label: 'Бизнес', icon: <BusinessIcon /> },
    { value: 'creative', label: 'Креативный', icon: <CreativeIcon /> },
    { value: 'beauty', label: 'Бьюти', icon: <BeautyIcon /> },
    { value: 'tech', label: 'Технологии', icon: <TechIcon /> },
    { value: 'quiet', label: 'Тихий', icon: <QuietIcon /> }
  ];

  const popularCities = [
    {
      name: 'Москва',
      image: '/api/placeholder/400/200',
      links: [
        'Все коворкинги Москвы',
        'Коворкинги Москвы на карте',
        'Топ 10 коворкингов Москвы'
      ],
      stats: '150+ пространств'
    },
    {
      name: 'Санкт-Петербург',
      image: '/api/placeholder/400/200',
      links: [
        'Все коворкинги Питера',
        'Коворкинги Питера на карте',
        'Топ 10 коворкингов Питера'
      ],
      stats: '80+ пространств'
    },
    {
      name: 'Все города',
      image: '/api/placeholder/400/200',
      links: [
        'Все коворкинги России',
        'Коворкинги России на карте',
        'Топ 10 коворкингов России'
      ],
      stats: '500+ пространств'
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({ selectedCity, selectedType, searchQuery });
  };

  const goChooseCoworking = () => {
    navigate('/coworking')
  }

  return (
    <div className="coworking-main">
      <section className="coworking-hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-mini-title">ПРЕМИУМ КОВОРКИНГ ПРОСТРАНСТВА</div>
            <h1 className="hero-main-title">
              Найдите идеальное 
              <span className="title-highlight"> рабочее пространство</span>
            </h1>
            <p className="hero-description">
              Более 100+ профессиональных коворкингов по всей России. 
              Современная инфраструктура, гибкие условия и комфортная атмосфера для вашего бизнеса.
            </p>
          </div>

          <div className="search-filter">
            <form onSubmit={handleSearch} className="filter-form">
              <div className="filter-row">
                <div className="filter-group">
                  <label className="filter-label">Город</label>
                  <select 
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="filter-select"
                  >
                    <option value="">Все города</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Тип пространства</label>
                  <select 
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="filter-select"
                  >
                    <option value="">Все типы</option>
                    {coworkingTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Поиск</label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Название или адрес..."
                    className="filter-input"
                  />
                </div>

                <button type="submit" className="filter-button">
                  Найти
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section id="types" className="types-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">Типы пространств</h2>
            <p className="section-subtitle">Выберите подходящий формат для вашей работы</p>
          </div>
          
          <div className="types-grid">
            {coworkingTypes.map(type => (
              <div 
                key={type.value}
                className={`type-card ${selectedType === type.value ? 'active' : ''}`}
                onClick={() => setSelectedType(type.value)}
              >
                <div className="type-icon">
                  {type.icon}
                </div>
                <h3 className="type-title">{type.label}</h3>
                <p className="type-description">
                  {type.value === 'business' && 'Профессиональные пространства для деловых встреч и переговоров'}
                  {type.value === 'creative' && 'Яркие пространства для творческих профессий и дизайнеров'}
                  {type.value === 'beauty' && 'Специализированные зоны для бьюти-специалистов и мастеров'}
                  {type.value === 'tech' && 'Оснащенные технически пространства для IT и разработки'}
                  {type.value === 'quiet' && 'Тихие зоны для концентрации и продуктивной работы'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='choose-city-section'>
        <div className='section-container'>
          <div className='section-header'>
            <h2 className='section-title'>Все коворкинги России 2025</h2>
            <p className='section-subtitle'>Найдите идеальное пространство в вашем городе</p>
          </div>
          
          <div className='popular-city-block'>
            {popularCities.map((city, index) => (
              <div key={city.name} className='popular-item' onClick={(goChooseCoworking)}>
                <div className='city-image'>
                  <div className='city-overlay'></div>
                  <div className='city-content'>
                    <h3 className='city-name'>{city.name}</h3>
                    <div className='city-stats'>{city.stats}</div>
                  </div>
                </div>
                
                <div className='city-links'>
                  {city.links.map((link, linkIndex) => (
                    <a key={linkIndex} className='city-link'>
                      {link}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14"></path>
                        <path d="m12 5 7 7-7 7"></path>
                      </svg>
                    </a>
                  ))}
                </div>
                
                <button className='city-explore-button'>
                  Исследовать
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 18 6-6-6-6"></path>
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;