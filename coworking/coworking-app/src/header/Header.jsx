import './Header.css'

export default function Header() {
    return (
        <header className='header'>
            <div className='header-content'>
                <div className='company-name'>
                    <span className='header-name'>
                        Coworkingi
                    </span>
                    <span className='under-name'>
                        Все пространства для работы
                    </span>
                </div>

                <div className='other-header-info'>
                    <button className='header-button'>
                        Подобрать офис
                    </button>
                    <a className='header-link add' href='/coworking/new'>
                        Добавить пространство
                    </a>
                    <a className='header-link login' href='/login'>
                        Войти
                    </a>
                </div>
            </div>
        </header>
    )
}