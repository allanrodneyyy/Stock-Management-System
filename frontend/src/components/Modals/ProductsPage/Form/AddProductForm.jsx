import { useFormStatus } from "react-dom";
import Labels from "../../../Labels/Labels";
import Buttons from "../../../Buttons/Buttons";


function AddProductForm({ setIsModalOpen, productNameRef, productNameError, skuNameRef, skuError }) {

  const { data, pending } = useFormStatus();

  const handleCloseModal = (e) => {
    e.preventDefault();
    setIsModalOpen(false);
  }

  return (
    <>
      <header className="mb-5">
        <section className="flex justify-between">
          <p className="font-bold">Add New Product</p>
          <button className="hover:cursor-pointer" onClick={handleCloseModal}>X</button>
        </section>
        {/* <section>
            <p className="text-gray-500">Create a new client profile</p>
          </section> */}
      </header>
      <section className="grid grid-cols-2 gap-y-2 gap-x-4 mb-5">
        <div className="space-y-0.5">
          <Labels.Labels text={"Product Name"} labelFor={"product_name"} isRequired={true} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2" type="text" name="product_name" id=""
            ref={productNameRef} />

          {productNameError && <Labels.ErrorLabel text={'Please enter a product name'} />}
        </div>
        <div className="space-y-0.5">
          <Labels.Labels text={"SKU"} labelFor={"sku"} isRequired={true} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" type="text" name="sku" id=""
            placeholder="eg., SKU-001"
            ref={skuNameRef} />

          {skuError && <Labels.ErrorLabel text={'Please enter sku'} />}
        </div>
        <div className="col-span-2 space-y-0.5">
          <Labels.Labels text={"Category"} labelFor={"category"} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" type="text" name="category" id=""
            placeholder="e.g., Food" />
        </div>
        <div className="col-span-2 space-y-0.5">
          <Labels.Labels text={"Notes"} labelFor={"notes"} />
          <textarea name="notes" id="notes" className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2 resize-none"></textarea>
        </div>
      </section>
      <p>
        {data ? data?.get("username") : null}
      </p>

      <footer className="flex justify-end gap-2">
        <Buttons title={"Cancel"} action={'cancel'} event={handleCloseModal} />
        <button className="border" type="submit">Add Product</button>
        {/* <Buttons title={"Add Product"} action={'add'} /> */}
      </footer>
    </>
  )
}

export default AddProductForm;