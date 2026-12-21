import { useEffect } from "react";
import DeleteProductForm from "./Form/DeleteProductForm";
import axios from "axios";
import { useContext } from "react";
import { ToastContext } from "../../../context/ToastContext";

function DeleteProductModal({ deleteProductFormRef, setIsDeleteModalOpen, productIdRef, loadProducts }) {

  const { toast } = useContext(ToastContext);

  const handleCloseModal = (e) => {
    e.preventDefault();
    setIsDeleteModalOpen(false);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    handleCloseModal(e);
    const response = await axios.delete(`/api/products/${productIdRef.current}`);
    if (parseInt(response.status) === 201) {
      loadProducts();
      toast.info('Product deleted successfully');
    }
  }

  useEffect(() => {
    deleteProductFormRef.current.showModal();
  }, []);


  return (
    <dialog ref={deleteProductFormRef} className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
      <form className="text-sm sm:text-base" onSubmit={handleSubmit} >
        <DeleteProductForm
          handleCloseModal={handleCloseModal}
        />
      </form >
    </dialog >

  )
}


export default DeleteProductModal;