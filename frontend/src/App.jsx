import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import { Route, Routes } from 'react-router'
import Aside from './components/Aside.jsx'
import ProductsPage from './pages/ProductsPage.jsx'
import { Toast } from './utils/toast/toast.jsx'
import { ToastContext } from './context/ToastContext.jsx'
import { ProductsContext } from './context/Products/ProductsContext.jsx'
import StockManagementPage from './pages/StockManagementPage.jsx'
import axios from 'axios'

function App() {
  const [showHamburgerIcon, setShowHamburgerIcon] = useState(false);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const toast = new Toast();


  const loadProducts = async (searchValue = '') => {
    const response = await axios.get(`/api/products?value=${searchValue.trim()}`)
      .catch(({ status }) => {
        CheckErrorStatus(status, toast);
      });

    if (response) {
      setIsLoading(false);
      setProducts(response.data);
    }
  }



  return (
    <>
      <ToastContext value={{ toast }}>

        <Header setShowHamburgerIcon={setShowHamburgerIcon} />
        <div className='flex min-h-screen sm:static relative'>
          <Aside showHamburgerIcon={showHamburgerIcon} />
          <ProductsContext value={{ loadProducts, products, setProducts, isLoading, setIsLoading }}>
            <Routes>

              <Route path="products" element={<ProductsPage />} />
              <Route path="stocks" element={<StockManagementPage />} />

            </Routes>
          </ProductsContext>
        </div>
      </ToastContext>


    </>
  )
}

export default App
