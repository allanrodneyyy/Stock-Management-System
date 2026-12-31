import { useEffect, useRef, useState } from "react";
import axios from 'axios';
import AddProductForm from "./Form/AddProductForm";
import { useContext } from "react";
import { ToastContext } from "../../context/ToastContext";
import validateProductData from "../../utils/ProductFormValidator";
import CheckErrorStatus from "../../utils/CheckErrorStatus";
import { ProductsContext } from "../../context/Products/ProductsContext";


function AddProductModal({ setIsModalOpen, addProductModalRef, pageNumber }) {

  const { toast } = useContext(ToastContext);
  const { setProducts, loadProducts } = useContext(ProductsContext);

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

    const { datas } = validateProductData(newProductData, productNameRef, skuNameRef, setProductNameError, setSkuError);

    if (datas) {
      setProductNameError(false);
      setSkuError(false);
      setButtonLoading(true);
      submitProduct(datas, e.target);
    }

  }


  async function submitProduct(datas, form) {
    const response = await axios.post('/api/products', datas)
      .catch(({ status }) => {
        CheckErrorStatus(status, toast);
        setButtonLoading(false);
      });

    if (response) {
      setButtonLoading(false);
      toast.success('Successfully created a product');
      form.reset();
      setIsModalOpen(false);
      loadProducts('', pageNumber);
    }

  }



  return (
    <dialog ref={addProductModalRef} closedby="none" className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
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