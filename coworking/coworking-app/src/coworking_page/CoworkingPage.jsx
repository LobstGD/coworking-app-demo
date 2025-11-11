import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './CoworkingPage.css';

export default function CoworkingPage() {
    const { name } = useParams();
    const [coworking, setCoworking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);
    const [selectedDate, setSelectedDate] = useState('');
    const [formData, setFormData] = useState({
        phone: '',
        email: '',
        name: '',
        comment: '',
        tariff: ''
    });

    useEffect(() => {
        const fetchCoworking = async () => {
            try {
                const response = await fetch(`http://localhost:8080/coworking/get/by-name/${name}`);
                if (response.ok) {
                    const data = await response.json();
                    setCoworking(data);
                } else {
                    console.error('Коворкинг не найден');
                }
            } catch (error) {
                console.error('Ошибка загрузки коворкинга:', error);
            } finally {
                setLoading(false);
            }
        };

        if (name) {
            fetchCoworking();
        }
    }, [name]);

    const getRandomGalleryImages = () => {
        if (!coworking?.images || coworking.images.length === 0) {
            return [];
        }

        const imagesCopy = [...coworking.images];
        

        for (let i = imagesCopy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [imagesCopy[i], imagesCopy[j]] = [imagesCopy[j], imagesCopy[i]];
        }
        
        return imagesCopy.slice(0, 4);
    };

    const generateCalendar = () => {
        const dates = [];
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();
        
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dateString = date.toISOString().split('T')[0];
            
            const isBooked = Math.random() < 0.3;
            const basePrice = coworking?.tariffs?.[0]?.price || 490;
            const price = isBooked ? null : basePrice + Math.floor(Math.random() * 200);
            
            dates.push({
                date: dateString,
                day: day,
                isWeekend: date.getDay() === 0 || date.getDay() === 6,
                isBooked: isBooked,
                price: price,
                display: date.toLocaleDateString('ru-RU', { 
                    day: 'numeric', 
                    month: 'short' 
                })
            });
        }
        return dates;
    };

    const calendarDates = generateCalendar();

    const handleBookClick = () => {
        setShowBookingModal(true);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDateSelect = (date) => {
        if (!date.isBooked) {
            setSelectedDate(date.date);
            setShowCalendar(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({
            ...formData,
            selectedDate,
            coworkingId: coworking?.id,
            timestamp: new Date().toISOString()
        });
        alert('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
        setShowBookingModal(false);
        setFormData({
            phone: '',
            email: '',
            name: '',
            comment: '',
            tariff: ''
        });
        setSelectedDate('');
    };

    if (loading) {
        return <div className="loading">Загрузка...</div>;
    }

    if (!coworking) {
        return <div className="error">Коворкинг не найден</div>;
    }

    const randomGalleryImages = getRandomGalleryImages();

    return (
        <div className='main-coworking-container'>
            <div className='content-wrapper'>
                <div className='coworking-container'>
                    <div className='mini-nav'>
                        <a className='nav'>Главная » </a>
                        <a className='nav'>Коворкинги России » </a>
                        <a className='nav'>Коворкинги {coworking.city} » </a>
                        <a className='nav'>{coworking.name}</a>
                    </div>

                    <div className='coworking-info'>
                        <div className='coworking-main-info'>
                            {coworking.logoUrl ? (
                                <img 
                                    src={`http://localhost:8080${coworking.logoUrl}`} 
                                    alt="Логотип" 
                                    className='coworking-logo'
                                />
                            ) : (
                                <div className='coworking-placeholder'/>
                            )}
                            <div className='coworking-name-column'>
                                <div className='coworking-name'>
                                    {coworking.name}
                                </div>
                                <div className='coworking-type'>{coworking.type}</div>
                                <a className='share'>Поделиться</a>
                            </div>
                        </div>
                        <div className='buttons'>
                            <button className='button primary-btn'>Оплатить онлайн</button>
                            <button 
                                className='button secondary-btn'
                                onClick={handleBookClick}
                            >
                                Забронировать
                            </button>
                        </div>
                    </div>

                    <div className='org-info_description'>
                        {coworking.description || `${coworking.name} - современный коворкинг в ${coworking.city}. ${coworking.full_name}`}
                    </div>

                    <div className='gallery-section'>
                        <div className='gallery'>
                            {coworking.mainImageUrl ? (
                                <img 
                                    src={`http://localhost:8080${coworking.mainImageUrl}`} 
                                    alt="Главное изображение" 
                                    className='main-gallery-item'
                                />
                            ) : (
                                <div className='main-gallery-item'/>
                            )}
                            <div className='other-gallery-items'>
                                {randomGalleryImages.map((image, index) => (
                                    <div key={index} className='gallery-item'>
                                        <img 
                                            src={`http://localhost:8080${image.imageUrl}`} 
                                            alt={`Галерея ${index + 1}`} 
                                            className='gallery-item-img'
                                        />
                                    </div>
                                ))}
                                {Array.from({ length: 4 - randomGalleryImages.length }).map((_, index) => (
                                    <div key={`placeholder-${index}`} className='gallery-item' />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className='rental_rates'>
                    <h2 className='section-title'>Тарифы на аренду</h2>

                    <div className='tarif-block'>
                        {coworking.tariffs && coworking.tariffs.map((tariff, index) => (
                            <div key={tariff.id} className='tarif-item'>
                                <span className='type'>{tariff.type}</span>
                                <div className='tarif-title main'>{tariff.name}</div>
                                <div className='tarif-title price'>{tariff.price} ₽/час</div>
                                <div className='tarif-placeholder'/>
                                <div className='tarif-description'>{tariff.description}</div>
                                <a className='details-link'>Подробнее</a>
                                <button 
                                    className='button primary-btn full-width'
                                    onClick={handleBookClick}
                                >
                                    Забронировать
                                </button>
                            </div>
                        ))}
                        
                        {(!coworking.tariffs || coworking.tariffs.length === 0) && (
                            <div className='no-tariffs'>Тарифы временно недоступны</div>
                        )}
                    </div>
                </div>

                {showBookingModal && (
                    <div className='booking-modal-overlay'>
                        <div className='booking-modal'>
                            <div className='modal-header'>
                                <h2>Запрос в {coworking.name}</h2>
                                <p className='modal-subtitle'>Заполните форму, и мы скоро с вами свяжемся</p>
                                <button 
                                    className='close-button'
                                    onClick={() => setShowBookingModal(false)}
                                >
                                    ✕
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className='booking-form'>
                                <div className='form-group'>
                                    <label className='form-label'>
                                        Выберите дату *
                                    </label>
                                    <div className='date-picker'>
                                        <div 
                                            className='date-input'
                                            onClick={() => setShowCalendar(!showCalendar)}
                                        >
                                            {selectedDate ? 
                                                new Date(selectedDate).toLocaleDateString('ru-RU') : 
                                                'Выберите дату'
                                            }
                                            <span className='calendar-icon'>📅</span>
                                        </div>
                                        
                                        {showCalendar && (
                                            <div className='calendar-dropdown'>
                                                <div className='calendar-header'>
                                                    <h4>Выберите дату</h4>
                                                    <button 
                                                        type='button'
                                                        className='close-calendar'
                                                        onClick={() => setShowCalendar(false)}
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                                <div className='calendar-grid'>
                                                    {calendarDates.map(date => (
                                                        <div
                                                            key={date.date}
                                                            className={`calendar-day ${
                                                                date.isBooked ? 'booked' : 
                                                                date.isWeekend ? 'weekend' : 
                                                                selectedDate === date.date ? 'selected' : 'available'
                                                            }`}
                                                            onClick={() => handleDateSelect(date)}
                                                        >
                                                            <div className='day-number'>{date.day}</div>
                                                            {!date.isBooked && date.price && (
                                                                <div className='day-price'>{date.price} ₽</div>
                                                            )}
                                                            {date.isBooked && (
                                                                <div className='booked-label'>Занято</div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className='form-group'>
                                    <label className='form-label'>
                                        Выберите тариф *
                                        <a className='tarif-info-link'>Подробнее о тарифах</a>
                                    </label>
                                    <select 
                                        name='tariff'
                                        value={formData.tariff}
                                        onChange={handleInputChange}
                                        className='form-select'
                                        required
                                    >
                                        <option value=''>Выбрать</option>
                                        {coworking.tariffs && coworking.tariffs.map(tariff => (
                                            <option key={tariff.id} value={tariff.name}>
                                                {tariff.name} - {tariff.price} ₽/час
                                            </option>
                                        ))}
                                    </select>
                                    <div className='payment-info'>
                                        💳 Предоплата не требуется - платите на месте
                                    </div>
                                </div>

                                <div className='form-group'>
                                    <label className='form-label'>Телефон *</label>
                                    <input
                                        type='tel'
                                        name='phone'
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className='form-input'
                                        placeholder='+7 (___) ___-__-__'
                                        required
                                    />
                                </div>

                                <div className='form-group'>
                                    <label className='form-label'>Ваш email</label>
                                    <input
                                        type='email'
                                        name='email'
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className='form-input'
                                        placeholder='example@email.com'
                                    />
                                </div>

                                <div className='form-group'>
                                    <label className='form-label'>Имя</label>
                                    <input
                                        type='text'
                                        name='name'
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className='form-input'
                                        placeholder='Как вас зовут'
                                    />
                                </div>

                                <div className='form-group'>
                                    <label className='form-label'>Комментарий</label>
                                    <textarea
                                        name='comment'
                                        value={formData.comment}
                                        onChange={handleInputChange}
                                        className='form-textarea'
                                        placeholder='Например: также рассматриваю предложения для команды из 10 человек с такими услугами как ...'
                                        rows='3'
                                    />
                                </div>

                                <button type='submit' className='submit-button'>
                                    Оставить заявку
                                </button>

                                <div className='privacy-notice'>
                                    Отправляя заявку, вы принимаете положение<br />
                                    <a href='#'>Политики обработки персональных данных</a>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className='reviews-container'>
                    <div className='reviews-header'>
                        <div className='review-title'>Отзывы о {coworking.name}</div>
                    </div>
                    
                    <div className='reviews-scrollable'>
                        <div className='reviews'>
                            {coworking.reviews && coworking.reviews.length > 0 ? (
                                coworking.reviews.map((review, index) => (
                                    <div key={index} className='review-item'>
                                        <div className='author-row'>
                                            <div className='comment-author'>{review.authorName || 'Аноним'}</div>
                                            <div className='comment-date'>
                                                {new Date(review.createdAt || new Date()).toLocaleDateString('ru-RU')}
                                            </div>
                                        </div>
                                        <div className='comment-content'>{review.content || 'Отличный коворкинг!'}</div>
                                    </div>
                                ))
                            ) : (
                                <>
                                    <div className='review-item'>
                                        <div className='author-row'>
                                            <div className='comment-author'>Michael Mikeshkin</div>
                                            <div className='comment-date'>20.06.2022</div>
                                        </div>
                                        <div className='comment-content'>Красивая площадка, хорошая атмосфера, профессиональный персонал! Рекомендую!</div>
                                    </div>
                                    
                                    <div className='review-item'>
                                        <div className='author-row'>
                                            <div className='comment-author'>Anna Petrova</div>
                                            <div className='comment-date'>15.07.2022</div>
                                        </div>
                                        <div className='comment-content'>Отличное место для работы! Быстрый интернет, удобные кресла и приятная атмосфера. Персонал всегда готов помочь.</div>
                                    </div>
                                    
                                    <div className='review-item'>
                                        <div className='author-row'>
                                            <div className='comment-author'>Sergey Ivanov</div>
                                            <div className='comment-date'>10.08.2022</div>
                                        </div>
                                        <div className='comment-content'>Очень понравилось обслуживание. Персонал всегда готов помочь, чистота и порядок. Буду рекомендовать коллегам!</div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                <div className='contact-info'>
                    <h2 className='section-title'>Контактная информация</h2>
                    <div className='contact-details'>
                        <div className='contact-item'>
                            <strong>Адрес:</strong> {coworking.address}
                        </div>
                        <div className='contact-item'>
                            <strong>Телефон:</strong> {coworking.phone}
                        </div>
                        <div className='contact-item'>
                            <strong>Email:</strong> {coworking.email}
                        </div>
                        {coworking.site && (
                            <div className='contact-item'>
                                <strong>Сайт:</strong> {coworking.site}
                            </div>
                        )}
                    </div>
                </div>

                <div className='other-coworking-services'>
                    <h2 className='section-title'>Другие коворкинги сети</h2>
                    
                    <div className='other-items'>
                        <div className='other-item'>
                            <div className='other-item-content'>
                                <div className='other-item-image'></div>
                                <div className='other-item-info'>
                                    <div className='other-item-title'>SOK Park</div>
                                    <div className='other-item-location'>Москва, Пресненская наб.</div>
                                    <div className='other-item-price'>от 1 200 ₽/день</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className='other-item'>
                            <div className='other-item-content'>
                                <div className='other-item-image'></div>
                                <div className='other-item-info'>
                                    <div className='other-item-title'>SOK Garden</div>
                                    <div className='other-item-location'>Москва, Садовое кольцо</div>
                                    <div className='other-item-price'>от 1 500 ₽/день</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className='other-item'>
                            <div className='other-item-content'>
                                <div className='other-item-image'></div>
                                <div className='other-item-info'>
                                    <div className='other-item-title'>SOK Business</div>
                                    <div className='other-item-location'>Москва, Сити</div>
                                    <div className='other-item-price'>от 2 000 ₽/день</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}