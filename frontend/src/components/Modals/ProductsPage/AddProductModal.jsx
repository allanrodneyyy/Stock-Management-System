import { useEffect } from "react";
import Labels from "../../Labels/Labels";
import Buttons from "../../Buttons/Buttons";

function AddProductModal({ setIsModalOpen, addProductModalRef }) {
  useEffect(() => {
    addProductModalRef.current.showModal();
  }, [])

  const handleCloseModal = (e) => {
    e.preventDefault();
    setIsModalOpen(false);

  }

  return (
    <dialog ref={addProductModalRef} className="m-auto w-[90%] sm:max-w-4/6 md:max-w-3/5 lg:max-w-lg backdrop:backdrop-contrast-50 p-5 rounded-xl">
      <form className="text-sm sm:text-base">
        <header className="mb-5">
          <section className="flex justify-between">
            <p className="font-bold">Add New Product</p>
            <button className="hover:cursor-pointer" onClick={handleCloseModal}>X</button>
          </section>
          {/* <section>
            <p className="text-gray-500">Create a new client profile</p>
          </section> */}
        </header>
        <section className="grid grid-cols-2 gap-2 mb-5">
          <div className="">
            <Labels text={"Product Name"} labelFor={"product_name"} isRequired={true} />
            <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2" type="text" name="product_name" id="" />
          </div>
          <div>
            <Labels text={"SKU"} labelFor={"sku"} isRequired={true} />
            <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2" type="text" name="sku" id="" />
          </div>
          <div className="col-span-2">
            <Labels text={"Category"} labelFor={"category"} />
            <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2" type="text" name="category" id="" />
          </div>
          <div className="col-span-2">
            <Labels text={"Notes"} labelFor={"notes"} />
            <textarea name="notes" id="notes" className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2 resize-none"></textarea>
          </div>
        </section>
        <footer className="flex justify-end gap-2">
          <Buttons title={"Cancel"} action={'cancel'} />
          <Buttons title={"Add Product"} action={'add'} />
        </footer>

      </form >

    </dialog >
  )
}


export default AddProductModal;