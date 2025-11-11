import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        username: '',
        password: '',
        confirmPassword: ''
    });

    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    async function handleSubmit(e) {
        e.preventDefault();
        console.log('Form data:', formData);
        
        if (isLogin) {
            try {
                const response = await fetch("http://localhost:8080/login", {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({
                        username: formData.username, 
                        password: formData.password
                    })
                });

                if (!response.ok) {
                    console.log("Response status is " + response.status);
                    alert('Ошибка входа! Проверьте логин и пароль.');
                    return;
                }
                
                const token = await response.text(); 
                localStorage.setItem("jwtToken", token);
                alert('Вход выполнен успешно!');
                navigate('/');

            } catch (error) {
                console.log("Error is: "+ error);
                alert('Ошибка соединения!');
            }
        } else {
            if (formData.password !== formData.confirmPassword) {
                alert('Пароли не совпадают!');
                return;
            }

            try {
                const response = await fetch("http://localhost:8080/register", {
                    method: "POST",
                    headers: {"Content-Type": "application/json"}, 
                    body: JSON.stringify({
                        username: formData.username,
                        password: formData.password,
                        email: formData.email,
                        phone: formData.phone
                    })
                });

                if (!response.ok) {
                    console.log("Response status is " + response.status);
                    alert('Ошибка регистрации!');
                    return;
                }

                alert('Регистрация завершена успешно!');
                navigate('/login'); 

            } catch (error) {
                console.log("Error is: "+ error);
                alert('Ошибка соединения!');
            }
        }
        
        setFormData({
            email: '',
            phone: '',
            username: '',
            password: '',
            confirmPassword: ''
        });
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setFormData({
            email: '',
            phone: '',
            username: '',
            password: '',
            confirmPassword: ''
        });
    };

    return (
        <div className='login-main-container'>
            <div className='login-content-wrapper'>
                <div className='login-container'>
                    <div className='mini-nav'>
                        <a className='nav' href='/'>Главная » </a>
                        <a className='nav' href='/login'>Личный кабинет</a>
                    </div>

                    <div className='login-card'>
                        <div className='login-header'>
                            <h1 className='login-title'>
                                {isLogin ? 'Вход в аккаунт' : 'Регистрация'}
                            </h1>
                            <p className='login-subtitle'>
                                {isLogin 
                                    ? 'Войдите в свой аккаунт для доступа к бронированиям' 
                                    : 'Создайте аккаунт для бронирования коворкингов'
                                }
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className='login-form'>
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
                                    placeholder='Введите имя пользователя'
                                    required
                                />
                            </div>

                            {!isLogin && (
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
                                </div>
                            )}

                            {!isLogin && (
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
                                </div>
                            )}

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
                                    placeholder='Введите пароль'
                                    required
                                />
                            </div>

                            {!isLogin && (
                                <div className='form-group'>
                                    <label className='form-label'>
                                        Подтвердите пароль *
                                    </label>
                                    <input
                                        type='password'
                                        name='confirmPassword'
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        className='form-input'
                                        placeholder='Повторите пароль'
                                        required
                                    />
                                </div>
                            )}

                            <button type='submit' className='login-submit-button'>
                                {isLogin ? 'Войти' : 'Зарегистрироваться'}
                            </button>

                            <div className='login-switch-mode'>
                                <span>
                                    {isLogin 
                                        ? 'Ещё нет аккаунта? ' 
                                        : 'Уже есть аккаунт? '
                                    }
                                </span>
                                <button 
                                    type='button'
                                    className='switch-mode-button'
                                    onClick={toggleMode}
                                >
                                    {isLogin ? 'Зарегистрироваться' : 'Войти'}
                                </button>
                            </div>

                            <div className='login-privacy-notice'>
                                Нажимая кнопку, вы принимаете положение<br />
                                <a href='#'>Политики обработки персональных данных</a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}