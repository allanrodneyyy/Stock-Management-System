import { useEffect } from "react";
import AddStockForm from "./Form/AddStockForm";

function AddStockModal({ addModalRef, setIsModalOpen }) {

  useEffect(() => {
    addModalRef.current.showModal();
  }, [])

  return (
    <>
      <dialog ref={addModalRef} closedby="none" className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
        <form className="text-sm sm:text-base" >
          <AddStockForm setIsModalOpen={setIsModalOpen} />

        </form >
      </dialog >
    </>
  )

}

export default AddStockModal;