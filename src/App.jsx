import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/navbar'
import Home from './components/home/home'
import { Route, Routes } from 'react-router-dom'
import Services from './components/services/services'
import About from './components/aboutus/about'
import Portfolio from './components/portfolio/portfolio'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path= '/' element={<Home/>}/>
        <Route path= '/services' element={<Services/>}/>
        <Route path= '/about' element={<About/>}/>
        <Route path= '/portfolio' element={<Portfolio/>}/>
      </Routes>
    </>
    
  )
}

export default App
