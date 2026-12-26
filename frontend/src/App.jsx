import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import { Route, Routes } from 'react-router'
import Aside from './components/Aside.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import { Toast } from './utils/toast/toast.jsx'
import { ToastContext } from './context/ToastContext.jsx'
import StockManagementPage from './pages/StockManagementPage.jsx'

function App() {
  const [showHamburgerIcon, setShowHamburgerIcon] = useState(false);
  const toast = new Toast();


  return (
    <>
      <ToastContext value={{ toast }}>
        <Header setShowHamburgerIcon={setShowHamburgerIcon} />
        <div className='flex min-h-screen sm:static relative'>
          <Aside showHamburgerIcon={showHamburgerIcon} />
          <Routes>
            <Route path="products" element={<ProductsPage />} />
            <Route path="stock_management" element={<StockManagementPage />} />
          </Routes>
        </div>
      </ToastContext>


    </>
  )
}

export default App
