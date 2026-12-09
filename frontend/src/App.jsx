import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import { Route, Routes } from 'react-router'
import Aside from './components/Aside.jsx'
import ProductsPage from './pages/ProductsPage.jsx'

function App() {
  const [showHamburgerIcon, setShowHamburgerIcon] = useState(false);

  return (
    <>
      <div className='flex sm:static relative'>
        <Header setShowHamburgerIcon={setShowHamburgerIcon} />
        <Aside showHamburgerIcon={showHamburgerIcon} />
      </div>
      <div>
        <Routes>
          <Route path="products" element={<ProductsPage setShowHamburgerIcon={setShowHamburgerIcon} />} />
        </Routes>
      </div>

    </>
  )
}

export default App
