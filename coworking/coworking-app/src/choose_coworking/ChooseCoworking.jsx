import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ChooseCoworking.css';

export default function ChooseCoworking() {
    const [coworkings, setCoworkings] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCoworkings = async () => {
            try {
                setLoading(true);
                const response = await fetch('http://localhost:8080/coworking/get/all');
                if (response.ok) {
                    const data = await response.json();
                    setCoworkings(data);
                } else {
                    console.error('Ошибка загрузки коворкингов');
                }
            } catch (error) {
                console.error('Ошибка загрузки коворкингов:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCoworkings();
    }, []);

    const handleBookClick = (coworkingName, e) => {
        e.stopPropagation();
        navigate(`/coworking/${coworkingName}`);
    };

    const handleDetailsClick = (coworkingName, e) => {
        e.stopPropagation();
        navigate(`/coworking/${coworkingName}`);
    };

    const handleCardClick = (coworkingName) => {
        navigate(`/coworking/${coworkingName}`);
    };

    const getMinPrice = (tariffs) => {
        if (!tariffs || tariffs.length === 0) return 490;
        return Math.min(...tariffs.map(t => parseInt(t.price) || 490));
    };

    const getMeetingRoomPrice = (tariffs) => {
        if (!tariffs) return 2000;
        const meetingRoom = tariffs.find(t => t.type === 'Переговорная комната');
        return meetingRoom ? parseInt(meetingRoom.price) : 2000;
    };

    return (
        <div className='coworking-container'>
            <div className='mini-nav'>
                <a className='nav'>Главная » </a>
                <a className='nav'>Коворкинги России » </a>
                <a className='nav'>Коворкинги Москвы </a>
            </div>
            
            <div className='page-title'>
                Коворкинги Москвы 2025
                <div className='results-count'>{coworkings.length} коворкингов</div>
            </div>
            
            <div className='page-description'>
                Все коворкинги Москвы, полный список: адреса и телефоны, цены, карта
            </div>

            <div className='filters-section'>
                <div className='filters-row'>
                    <div className='filter-group'>
                        <label className='filter-label'>Тип коворкинга</label>
                        <select className='filter-select'>
                            <option value="">Все типы</option>
                            <option value="business">Бизнес</option>
                            <option value="creative">Креативный</option>
                            <option value="beauty">Бьюти</option>
                            <option value="tech">Технологии</option>
                            <option value="quiet">Тихий</option>
                        </select>
                    </div>
                    
                    <div className='filter-group'>
                        <label className='filter-label'>Район</label>
                        <select className='filter-select'>
                            <option value="">Все районы</option>
                            <option value="center">Центральный</option>
                            <option value="north">Северный</option>
                            <option value="south">Южный</option>
                            <option value="east">Восточный</option>
                            <option value="west">Западный</option>
                        </select>
                    </div>
                    
                    <div className='filter-group'>
                        <label className='filter-label'>Сортировка</label>
                        <select className='filter-select'>
                            <option value="popular">По популярности</option>
                            <option value="price_asc">По цене (сначала дешевые)</option>
                            <option value="price_desc">По цене (сначала дорогие)</option>
                            <option value="rating">По рейтингу</option>
                            <option value="distance">По расстоянию</option>
                        </select>
                    </div>

                    <div className='filter-group'>
                        <label className='filter-label'>Цена за день</label>
                        <select className='filter-select'>
                            <option value="">Любая</option>
                            <option value="0-1000">до 1 000 ₽</option>
                            <option value="1000-2000">1 000 - 2 000 ₽</option>
                            <option value="2000-3000">2 000 - 3 000 ₽</option>
                            <option value="3000+">от 3 000 ₽</option>
                        </select>
                    </div>
                </div>
                
                <div className='filters-actions'>
                    <button className='filter-button active'>
                        Все
                    </button>
                    <button className='filter-button'>
                        У метро
                    </button>
                    <button className='filter-button'>
                        С парковкой
                    </button>
                    <button className='filter-button'>
                        24/7
                    </button>
                    <button className='filter-button'>
                        Кофе-бар
                    </button>
                </div>
            </div>

            <div className='catalog-page_pagination'>
                <div className='m-pagination active'>1</div>
                <div className='m-pagination'>2</div>
                <div className='m-pagination'>3</div>
                <div className='m-pagination'>4</div>
                <div className='m-pagination'>5</div>
                <div className='m-pagination'>6</div>
                <div className='m-pagination'>7</div>
            </div>

            <div className='card-item-container'>
                {loading ? (
                    <div className="loading">Загрузка коворкингов...</div>
                ) : (
                    coworkings.map((coworking) => {
                        const minPrice = getMinPrice(coworking.tariffs);
                        const dayPrice = minPrice * 8;
                        const monthPrice = dayPrice * 22;
                        const meetingPrice = getMeetingRoomPrice(coworking.tariffs);

                        return (
                            <div 
                                key={coworking.id} 
                                className='card-item'
                                onClick={() => handleCardClick(coworking.name)}
                            >
                                <div className='first-column'>
                                    {coworking.logoUrl ? (
                                        <img 
                                            src={`http://localhost:8080${coworking.logoUrl}`} 
                                            alt={coworking.name}
                                            className='image-placeholder'
                                        />
                                    ) : (
                                        <div className='image-placeholder'/>
                                    )}
                                    
                                    <div className='card-columns'>
                                        <div className='card-info'>
                                            <a className='org-title'>{coworking.name}</a>
                                            <div className='org-rating'>
                                                ⭐ 4.8 (16 отзывов)
                                            </div>

                                            <div className='list-org-info'>
                                                <div className='list-item'>
                                                    <div className='info-title'>Рабочее место</div>
                                                    <div className='price-block'>
                                                        от {dayPrice.toLocaleString()} Р/день, от {monthPrice.toLocaleString()} Р/месяц, от {minPrice} Р/час
                                                    </div>
                                                </div>
                                                <div className='list-item'>
                                                    <div className='info-title'>Переговорная</div>
                                                    <div className='price-block'>
                                                        от {meetingPrice} Р/час
                                                    </div>
                                                </div>
                                                <div className='list-item'>
                                                    <div className='info-title'>Удобства</div>
                                                    <div className='amenities'>
                                                        <span className='amenity'>🕒 24/7</span>
                                                        <span className='amenity'>🚇 У метро</span>
                                                        <span className='amenity'>🅿️ Парковка</span>
                                                        <span className='amenity'>☕ Кофе-бар</span>
                                                    </div>
                                                </div>      
                                                <div className='link-org'>
                                                    <a>Все удобства</a>
                                                    <a>Все тарифы</a>
                                                </div>            
                                            </div>
                                        </div>
                                        
                                        <div className='metro-wrapper'>
                                            <span className='metro-station'>🚇 {coworking.city}</span>
                                            <span className='address'>{coworking.address}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className='card-buttons'>
                                    <button 
                                        className='button primary'
                                        onClick={(e) => handleBookClick(coworking.name, e)}
                                    >
                                        Забронировать
                                    </button>
                                    <button 
                                        className='button secondary'
                                        onClick={(e) => handleDetailsClick(coworking.name, e)}
                                    >
                                        Подробнее
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}

                {!loading && coworkings.length === 0 && (
                    <div className='no-results'>
                        Коворкинги не найдены
                    </div>
                )}
            </div>

            <div className='catalog-page_pagination bottom'>
                <div className='m-pagination active'>1</div>
                <div className='m-pagination'>2</div>
                <div className='m-pagination'>3</div>
                <div className='m-pagination'>4</div>
                <div className='m-pagination'>5</div>
                <div className='m-pagination'>6</div>
                <div className='m-pagination'>7</div>
            </div>
        </div>
    );
}