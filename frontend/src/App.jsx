import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import { Routes } from 'react-router'
import Aside from './components/Aside.jsx'

function App() {
  const [showHamburgerIcon, setShowHamburgerIcon] = useState(false);

  return (
    <>
      <div className='flex sm:static relative'>
        <Header setShowHamburgerIcon={setShowHamburgerIcon} />
        <Aside showHamburgerIcon={showHamburgerIcon} />
      </div>
      <div>
        {/* <Routes>
        </Routes> */}
      </div>

    </>
  )
}

export default App
