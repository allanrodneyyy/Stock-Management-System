import { useEffect, useRef, useState } from "react";
import axios from 'axios';
import AddProductForm from "./Form/AddProductForm";
import { useContext } from "react";
import { ToastContext } from "../../../context/ToastContext";
import EditProductForm from "./Form/EditProductForm";


function EditProductModal({ editProductModalRef, productRef }) {

  const { toast } = useContext(ToastContext);

  console.log(productRef);

  useEffect(() => {
    editProductModalRef.current.showModal();
  }, [])


  return (
    <dialog ref={editProductModalRef} className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
      <form className="text-sm sm:text-base" >
        <EditProductForm />
      </form >
    </dialog >

  )
}


export default EditProductModal;