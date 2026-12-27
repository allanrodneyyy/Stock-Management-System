import { useEffect } from "react";
import DeleteProductForm from "./Form/DeleteProductForm";
import axios from "axios";
import { useContext } from "react";
import { ToastContext } from "../../context/ToastContext";
import BAD_GATEWAY from "../../utils/toast/ErrorMessages";
import CheckErrorStatus from "../../utils/CheckErrorStatus";

function DeleteProductModal({ deleteProductFormRef, setIsDeleteModalOpen, productIdRef, loadProducts, setIsBeingDeleted }) {

  const { toast } = useContext(ToastContext);

  const handleCloseModal = (e) => {
    e.preventDefault();
    setIsDeleteModalOpen(false);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsBeingDeleted(true);
    handleCloseModal(e);

    deleteProduct();
  }

  const deleteProduct = async (e) => {
    const response = await axios.delete(`/api/products/${productIdRef.current}`)
      .catch(({ status }) => {
        CheckErrorStatus(status);
      });

    if (response) {
      await loadProducts();
      toast.info('Product deleted successfully');
      productIdRef.current = null;
      setIsBeingDeleted(false);
    }
  }

  useEffect(() => {
    deleteProductFormRef.current.showModal();
  }, []);


  return (
    <dialog ref={deleteProductFormRef} closedby="none" className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
      <form className="text-sm sm:text-base" onSubmit={handleSubmit} >
        <DeleteProductForm
          handleCloseModal={handleCloseModal}
        />
      </form >
    </dialog >

  )
}


export default DeleteProductModal;