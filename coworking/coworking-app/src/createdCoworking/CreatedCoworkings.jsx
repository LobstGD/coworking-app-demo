import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './CreatedCoworkings.css';

const SvgIcons = {
  Building: () => (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 21H5C4.44772 21 4 20.5523 4 20V11L10 6L16 11V20C16 20.5523 15.5523 21 15 21H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 21V16H14V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 9H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 13H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 9H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M13 13H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Clock: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
      <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Plus: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Eye: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Edit: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10217 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Trash: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 6H5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 11V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14 11V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ArrowLeft: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  EmptyBuilding: () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 21H5C4.44772 21 4 20.5523 4 20V11L10 6L16 11V20C16 20.5523 15.5523 21 15 21H19Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5"/>
      <path d="M10 21V16H14V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5"/>
      <path d="M9 9H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5"/>
      <path d="M9 13H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5"/>
      <path d="M13 9H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5"/>
      <path d="M13 13H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5"/>
    </svg>
  )
};

const CreatedCoworkings = () => {
  const [myCoworkings, setMyCoworkings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyCoworkings = async () => {
      try {
        const token = localStorage.getItem('jwtToken');
        if (!token) {
          navigate('/login');
          return;
        }

        const response = await fetch('http://localhost:8080/coworking/get/get_by_token', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          setMyCoworkings(data);
        } else {
          console.error('Ошибка загрузки коворкингов');
        }
      } catch (error) {
        console.error('Ошибка загрузки коворкингов:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyCoworkings();
  }, [navigate]);

  const statusLabels = {
    active: 'Активен',
    pending: 'На модерации',
    rejected: 'Отклонен'
  };

  const statusColors = {
    active: '#26ba97',
    pending: '#ed8936',
    rejected: '#e53e3e'
  };

  const filteredCoworkings = myCoworkings.filter(coworking => {
    if (filter === 'all') return true;
    return coworking.status === filter;
  });

  const handleEdit = (id) => {
    console.log('Редактировать коворкинг:', id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот коворкинг?')) {
      try {
        const token = localStorage.getItem('jwtToken');
        const response = await fetch(`http://localhost:8080/coworking/delete/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (response.ok) {
          setMyCoworkings(prev => prev.filter(coworking => coworking.id !== id));
        } else {
          alert('Ошибка при удалении коворкинга');
        }
      } catch (error) {
        console.error('Ошибка удаления коворкинга:', error);
        alert('Ошибка при удалении коворкинга');
      }
    }
  };

  const handleView = (coworkingName) => {
    navigate(`/coworking/${coworkingName}`);
  };

  const handleAddCoworking = () => {
    navigate('/create-coworking');
  };

  const getStats = () => {
    const total = myCoworkings.length;
    const active = myCoworkings.filter(c => c.status === 'active').length;
    const pending = myCoworkings.filter(c => c.status === 'pending').length;
    
    return { total, active, pending };
  };

  const getMinPrice = (tariffs) => {
    if (!tariffs || tariffs.length === 0) return 490;
    const prices = tariffs.map(t => parseInt(t.price) || 490);
    return Math.min(...prices);
  };

  const getBookingsCount = (coworking) => {
    return Math.floor(Math.random() * 20); 
  };

  const getRating = (coworking) => {

    return (Math.random() * 1 + 4).toFixed(1); 
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="created-coworkings-container">
        <div className="content-wrapper">
          <div className="loading">Загрузка ваших коворкингов...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="created-coworkings-container">
      <div className="content-wrapper">
        <div className='mini-nav'>
          <a className='nav' href='/'>Главная » </a>
          <a className='nav' href='/created'>Мои коворкинги</a>
        </div>

        <div className="created-coworkings-header">
          <h1 className="created-coworkings-title">Мои коворкинги</h1>
          <p className="created-coworkings-subtitle">
            Управляйте вашими коворкингами и отслеживайте статистику
          </p>
        </div>

        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon total">
              <SvgIcons.Building />
            </div>
            <div className="stat-info">
              <div className="stat-number">{stats.total}</div>
              <div className="stat-label">Всего коворкингов</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon active">
              <SvgIcons.Check />
            </div>
            <div className="stat-info">
              <div className="stat-number">{stats.active}</div>
              <div className="stat-label">Активных</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon pending">
              <SvgIcons.Clock />
            </div>
            <div className="stat-info">
              <div className="stat-number">{stats.pending}</div>
              <div className="stat-label">На модерации</div>
            </div>
          </div>
        </div>

        <div className="actions-section">
          <div className="filters">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Все
            </button>
            <button 
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Активные
            </button>
            <button 
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              На модерации
            </button>
          </div>
          
          <button className="add-coworking-btn" onClick={handleAddCoworking}>
            <SvgIcons.Plus />
            Добавить коворкинг
          </button>
        </div>

        <div className="coworkings-list">
          {filteredCoworkings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <SvgIcons.EmptyBuilding />
              </div>
              <h3>Коворкинги не найдены</h3>
              <p>У вас пока нет коворкингов{filter !== 'all' && ` со статусом "${statusLabels[filter]}"`}</p>
              <button className="add-coworking-btn primary" onClick={handleAddCoworking}>
                <SvgIcons.Plus />
                Добавить первый коворкинг
              </button>
            </div>
          ) : (
            filteredCoworkings.map(coworking => {
              const minPrice = getMinPrice(coworking.tariffs);
              const bookings = getBookingsCount(coworking);
              const rating = getRating(coworking);
              
              return (
                <div key={coworking.id} className="coworking-card">
                  <div className="coworking-main-info">
                    <div className="coworking-logo">
                      {coworking.logoUrl ? (
                        <img 
                          src={`http://localhost:8080${coworking.logoUrl}`} 
                          alt={coworking.name} 
                        />
                      ) : (
                        <div className="logo-placeholder">
                          {coworking.abbreviation || coworking.name.substring(0, 3).toUpperCase()}
                        </div>
                      )}
                    </div>
                    
                    <div className="coworking-details">
                      <div className="coworking-header">
                        <h3 className="coworking-name">{coworking.name}</h3>
                        <span 
                          className="status-badge"
                          style={{ backgroundColor: statusColors[coworking.status || 'active'] }}
                        >
                          {statusLabels[coworking.status || 'active']}
                        </span>
                      </div>
                      
                      <div className="coworking-meta">
                        <span className="meta-item">
                          <strong>Город:</strong> {coworking.city}
                        </span>
                        <span className="meta-item">
                          <strong>Тип:</strong> {coworking.type}
                        </span>
                        <span className="meta-item">
                          <strong>Цена от:</strong> {minPrice} ₽/час
                        </span>
                      </div>

                      <div className="coworking-stats">
                        <div className="stat">
                          <div className="stat-value">{bookings}</div>
                          <div className="stat-label">бронирований</div>
                        </div>
                        <div className="stat">
                          <div className="stat-value">{rating}</div>
                          <div className="stat-label">рейтинг</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="coworking-actions">
                    <button 
                      className="action-btn view"
                      onClick={() => handleView(coworking.name)}
                    >
                      <SvgIcons.Eye />
                      Просмотреть
                    </button>
                    <button 
                      className="action-btn edit"
                      onClick={() => handleEdit(coworking.id)}
                    >
                      <SvgIcons.Edit />
                      Редактировать
                    </button>
                    <button 
                      className="action-btn delete"
                      onClick={() => handleDelete(coworking.id)}
                    >
                      <SvgIcons.Trash />
                      Удалить
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="pagination">
          <button className="pagination-btn disabled">
            <SvgIcons.ArrowLeft />
            Назад
          </button>
          <span className="pagination-info">Страница 1 из 1</span>
          <button className="pagination-btn disabled">
            Вперед
            <SvgIcons.ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatedCoworkings;