import { useEffect, useRef, useState } from "react";
import axios from 'axios';
import AddProductForm from "./Form/AddProductForm";
import { useContext } from "react";
import { ToastContext } from "../../../context/ToastContext";
import EditProductForm from "./Form/EditProductForm";
import validateProductData from "../ProductFormValidator";
import BAD_GATEWAY from "../../../utils/toast/ErrorMessages";

function EditProductModal({ editProductModalRef, productRef, setIsEditModalOpen }) {
  const { toast } = useContext(ToastContext);
  const productNameRef = useRef(null);
  const skuNameRef = useRef(null);

  const [productNameError, setProductNameError] = useState(false);
  const [skuError, setSkuError] = useState(false);

  useEffect(() => {
    editProductModalRef.current.showModal();
    productNameRef.current.focus();

  }, [])

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedProductData = Object.fromEntries(formData);
    const { datas } = validateProductData(updatedProductData, productNameRef, skuNameRef, setProductNameError, setSkuError);

    if (datas) {
      setProductNameError(false);
      setSkuError(false);
      submitProduct(datas, e.target);
    }
  }

  async function submitProduct(datas, form) {
    const response = await axios.patch(`/api/products/${productRef.current.id}`, datas)
      .catch(({ status }) => {
        if (status === 502) {
          toast.error(BAD_GATEWAY);
          setButtonLoading(false);
        }
      });

    console.log(response);


    // if (response) {
    //   toast.success('Successfully updated the product');
    //   form.reset();
    //   setIsModalOpen(false);
    //   console.log(response);
    // }

  }



  return (
    <dialog ref={editProductModalRef} closedby="none" className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
      <form className="text-sm sm:text-base" onSubmit={handleOnSubmit} >
        <EditProductForm
          productRef={productRef}
          productNameRef={productNameRef}
          productNameError={productNameError}
          skuNameRef={skuNameRef}
          skuError={skuError}
          setIsEditModalOpen={setIsEditModalOpen}
        />
      </form >
    </dialog >

  )
}


export default EditProductModal;