import { useEffect, useRef } from "react";
import Labels from "../../Labels/Labels";
import Buttons from "../../Buttons/Buttons";
import { useFormStatus } from "react-dom";
import AddProductForm from "./Form/AddProductForm";

function AddProductModal({ setIsModalOpen, addProductModalRef }) {

  const productNameRef = useRef(null);
  // const { pending, data } = useFormStatus();


  useEffect(() => {
    addProductModalRef.current.showModal();
    // productNameRef.current.focus();
  }, [])

  const handleCloseModal = (e) => {
    e.preventDefault();
    addProductModalRef.current.close();
    setIsModalOpen(false);
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const newClientData = Object.fromEntries(formData);
  }

  return (
    <dialog ref={addProductModalRef} className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
      <form className="text-sm sm:text-base" onSubmit={handleSubmit}>
        <AddProductForm handleCloseModal={handleCloseModal} productNameRef={productNameRef} />
      </form >

    </dialog >
  )
}


export default AddProductModal;