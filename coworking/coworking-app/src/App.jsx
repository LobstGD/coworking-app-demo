import './App.css'
import Header from './header/Header'
import ChooseCoworking from './choose_coworking/ChooseCoworking'
import HeroSection from './her_section/HeroSection'
import { Route, Router, Routes } from 'react-router-dom'
import CoworkingPage from './coworking_page/CoworkingPage'
import CreateCoworking from './create_coworking/CreateCoworking'
import LoginPage from './auth/LoginPage'
import RegisterPage from './auth/RegisterPage'
import CreatedCoworkings from './createdCoworking/CreatedCoworkings'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<HeroSection/>}/>
        <Route path='/coworking' element={<ChooseCoworking/>}/>
        <Route path='/coworking/:name' element={<CoworkingPage />}/>
        <Route path='/coworking/new' element={<CreateCoworking />}/>
        <Route path='/created' element={<CreatedCoworkings />}/>

        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/register' element={<RegisterPage/>}/>
      </Routes>
    </>
  )
}

export default App
