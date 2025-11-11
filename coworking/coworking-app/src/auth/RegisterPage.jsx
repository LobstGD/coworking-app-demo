import React, { useState } from 'react';
import './RegisterPage.css';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        username: '',
        password: '',
        confirmPassword: ''
    });
    const [passwordsMatch, setPasswordsMatch] = useState(true);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (name === 'password' || name === 'confirmPassword') {
            if (name === 'password') {
                setPasswordsMatch(value === formData.confirmPassword);
            } else {
                setPasswordsMatch(value === formData.password);
            }
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.confirmPassword) {
            setPasswordsMatch(false);
            alert('Пароли не совпадают!');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Пожалуйста, введите корректный email адрес');
            return;
        }

        if (formData.phone.length < 5) {
            alert('Пожалуйста, введите корректный номер телефона');
            return;
        }

        if (formData.username.length < 3) {
            alert('Имя пользователя должно содержать минимум 3 символа');
            return;
        }

        if (formData.password.length < 6) {
            alert('Пароль должен содержать минимум 6 символов');
            return;
        }

        console.log('Registration data:', formData);
        alert('Регистрация завершена успешно! Проверьте вашу почту для подтверждения.');

        setFormData({
            email: '',
            phone: '',
            username: '',
            password: '',
            confirmPassword: ''
        });
        setPasswordsMatch(true);
    };

    const handleLoginRedirect = () => {
        window.location.href = '/login';
    };

    return (
        <div className='register-main-container'>
            <div className='register-content-wrapper'>
                <div className='register-container'>
                    <div className='mini-nav'>
                        <a className='nav' href='/'>Главная » </a>
                        <a className='nav' href='/register'>Регистрация</a>
                    </div>

                    <div className='register-card'>
                        <div className='register-header'>
                            <h1 className='register-title'>
                                Создание аккаунта
                            </h1>
                            <p className='register-subtitle'>
                                Зарегистрируйтесь для доступа ко всем возможностям бронирования
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className='register-form'>
                            <div className='form-group'>
                                <label className='form-label'>
                                    Имя пользователя *
                                </label>
                                <input
                                    type='text'
                                    name='username'
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    className='form-input'
                                    placeholder='Придумайте уникальное имя'
                                    required
                                    minLength="3"
                                />
                                <div className='input-hint'>
                                    Минимум 3 символа, только буквы и цифры
                                </div>
                            </div>

                            <div className='form-group'>
                                <label className='form-label'>
                                    Email *
                                </label>
                                <input
                                    type='email'
                                    name='email'
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className='form-input'
                                    placeholder='example@email.com'
                                    required
                                />
                                <div className='input-hint'>
                                    На этот email придет подтверждение регистрации
                                </div>
                            </div>

                            <div className='form-group'>
                                <label className='form-label'>
                                    Телефон *
                                </label>
                                <input
                                    type='tel'
                                    name='phone'
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className='form-input'
                                    placeholder='+7 (___) ___-__-__'
                                    required
                                />
                                <div className='input-hint'>
                                    Для уведомлений о бронированиях
                                </div>
                            </div>

                            <div className='form-group'>
                                <label className='form-label'>
                                    Пароль *
                                </label>
                                <input
                                    type='password'
                                    name='password'
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className='form-input'
                                    placeholder='Придумайте надежный пароль'
                                    required
                                    minLength="6"
                                />
                                <div className='input-hint'>
                                    Минимум 6 символов
                                </div>
                            </div>

                            <div className='form-group'>
                                <label className='form-label'>
                                    Подтвердите пароль *
                                </label>
                                <input
                                    type='password'
                                    name='confirmPassword'
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    className={`form-input ${!passwordsMatch && formData.confirmPassword ? 'error' : ''}`}
                                    placeholder='Повторите пароль'
                                    required
                                />
                                {!passwordsMatch && formData.confirmPassword && (
                                    <div className='error-message'>
                                        Пароли не совпадают
                                    </div>
                                )}
                            </div>

                            <div className='agreement-section'>
                                <label className='checkbox-label'>
                                    <input type='checkbox' required />
                                    <span className='checkmark'></span>
                                    Я принимаю <a href='#'>Пользовательское соглашение</a>
                                </label>
                                
                                <label className='checkbox-label'>
                                    <input type='checkbox' required />
                                    <span className='checkmark'></span>
                                    Я согласен на <a href='#'>обработку персональных данных</a>
                                </label>

                                <label className='checkbox-label'>
                                    <input type='checkbox' />
                                    <span className='checkmark'></span>
                                    Хочу получать уведомления о специальных предложениях
                                </label>
                            </div>

                            <button type='submit' className='register-submit-button'>
                                Создать аккаунт
                            </button>

                            <div className='register-login-redirect'>
                                <span>Уже есть аккаунт? </span>
                                <button 
                                    type='button'
                                    className='login-redirect-button'
                                    onClick={handleLoginRedirect}
                                >
                                    Войти
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}