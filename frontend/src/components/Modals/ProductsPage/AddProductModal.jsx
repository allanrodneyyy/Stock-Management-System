import { useEffect, useRef, useState } from "react";
import axios from 'axios';
import AddProductForm from "./Form/AddProductForm";


function AddProductModal({ setIsModalOpen, addProductModalRef }) {

  const productNameRef = useRef(null);
  const skuNameRef = useRef(null);

  const [productNameError, setProductNameError] = useState(false);
  const [skuError, setSkuError] = useState(false);

  useEffect(() => {
    addProductModalRef.current.showModal();
    productNameRef.current.focus();
  }, [])


  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const newProductData = Object.fromEntries(formData);

    const result = validateProductData(newProductData);

    if (result)
      submitProduct(newProductData);
  }

  const validateProductData = (datas) => {
    const trimmedProductName = datas.product_name.trim();
    const trimmedSku = datas.sku.trim();

    if (!trimmedProductName || trimmedProductName === '') {
      productNameRef.current.focus();
      setProductNameError(true);
      return false;
    }
    if (!trimmedSku || trimmedSku === '') {
      skuNameRef.current.focus();
      setSkuError(true);
      return false
    }

    setProductNameError(false);
    setSkuError(false);
    return true;
  }

  async function submitProduct(datas) {
    const response = await axios.post('/api/products', datas);

  }

  return (
    <dialog ref={addProductModalRef} className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
      <form className="text-sm sm:text-base" onSubmit={handleSubmit}>
        <AddProductForm
          setIsModalOpen={setIsModalOpen}
          productNameRef={productNameRef}
          productNameError={productNameError}
          skuNameRef={skuNameRef}
          skuError={skuError}
        />
      </form >

    </dialog >
  )
}


export default AddProductModal;