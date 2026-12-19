import { useEffect, useRef, useState } from "react";
import axios from 'axios';
import AddProductForm from "./Form/AddProductForm";
import { useFormStatus } from "react-dom";
import { Toast } from "../../../utils/toast/toast";
import { ToastContainer, Slide } from "react-toastify";


function AddProductModal({ setIsModalOpen, addProductModalRef, setProducts }) {

  const toast = new Toast();
  const productNameRef = useRef(null);
  const skuNameRef = useRef(null);

  const [productNameError, setProductNameError] = useState(false);
  const [skuError, setSkuError] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);

  useEffect(() => {
    addProductModalRef.current.showModal();
    productNameRef.current.focus();
  }, [])


  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const newProductData = Object.fromEntries(formData);

    const validatedDataResult = validateProductData(newProductData);

    if (validatedDataResult) {
      setButtonLoading(true);
      submitProduct(validatedDataResult, e.target);
    }

  }

  const validateProductData = (datas) => {
    const trimmedProductName = datas.product_name.trim();
    const trimmedSku = datas.product_sku.trim();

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

    // Use spread operator to get all the unchanged values and trim product_name and sku
    datas = {
      ...datas,
      product_name: trimmedProductName,
      product_sku: trimmedSku
    }

    return datas

  }

  async function submitProduct(datas, form) {
    const response = await axios.post('/api/products', datas);
    if (response) {
      setButtonLoading(false);
      toast.success('Successfully created a product');
      form.reset();
      setProducts(prev => ([...prev, response.data]))
    }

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
          buttonLoading={buttonLoading}
        />

      </form >
    </dialog >

  )
}


export default AddProductModal;