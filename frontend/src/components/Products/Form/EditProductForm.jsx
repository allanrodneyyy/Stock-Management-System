import { useFormStatus } from "react-dom";
import Labels from "../../Labels/Labels";
import Buttons from "../../Buttons/Buttons";
import { MdAdd } from "react-icons/md";
import { useEffect, useState } from "react";


function EditProductForm({ productRef, productNameRef, productNameError, skuNameRef, skuError, setIsEditModalOpen, buttonLoading }) {

  const {
    product_name,
    product_sku,
    product_category,
    product_notes
  } = productRef.current;

  const handleCloseModal = (e) => {
    e.preventDefault();
    setIsEditModalOpen(false);
  }

  const SubmitButton = () => {
    return (
      <>
        <button className="flex items-center px-3 py-2 text-sm gap-4 rounded-lg hover:cursor-pointer text-white bg-black font-semibold" type="submit" disabled={buttonLoading}>
          <MdAdd />
          <p>{buttonLoading ? 'Submitting' : 'Edit Product'}</p>
        </button>
      </>
    )
  }



  return (
    <>
      <header className="mb-5">
        <section className="flex justify-between">
          <p className="font-bold">Edit Product</p>
          <button className="hover:cursor-pointer" onClick={handleCloseModal}>X</button>
        </section>
        {/* <section>
            <p className="text-gray-500">Create a new client profile</p>
          </section> */}
      </header>
      <section className="grid grid-cols-2 gap-y-2 gap-x-4 mb-5">
        <div className="col-span-2  sm:col-span-1 space-y-0.5">
          <Labels.Labels text={"Product Name"} labelFor={"product_name"} isRequired={true} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2" type="text" name="product_name" id=""
            defaultValue={product_name}
            ref={productNameRef}
          />

          {productNameError && <Labels.ErrorLabel text={'Please enter a product name'} />}
        </div>
        <div className="col-span-2  sm:col-span-1 space-y-0.5">
          <Labels.Labels text={"SKU"} labelFor={"product_sku"} isRequired={true} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" type="text" name="product_sku" id=""
            placeholder="eg., SKU-001"
            defaultValue={product_sku}
            ref={skuNameRef}
          />
          {skuError && <Labels.ErrorLabel text={'Please enter sku'} />}
        </div>
        <div className="col-span-2 space-y-0.5">
          <Labels.Labels text={"Category"} labelFor={"product_category"} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" type="text" name="product_category" id=""
            defaultValue={product_category}
            placeholder="e.g., Food" />
        </div>
        <div className="col-span-2 space-y-0.5">
          <Labels.Labels text={"Notes"} labelFor={"product_notes"} />
          <textarea name="product_notes" id="notes" className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2 resize-none"  defaultValue={product_notes} />
        </div>
      </section >

      <footer className="flex justify-end gap-2">
        <Buttons title={"Cancel"} action={'cancel'} event={handleCloseModal} />
        <SubmitButton />
        {/* <Buttons title={pending ? "Creating product" : "Add Product"} action={'add'} inForm={true} /> */}
      </footer>
    </>
  )
}

export default EditProductForm;