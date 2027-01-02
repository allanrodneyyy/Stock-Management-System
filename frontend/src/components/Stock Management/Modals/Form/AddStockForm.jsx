import { MdAdd } from "react-icons/md";
import Buttons from "../../../Buttons/Buttons";
import Labels from "../../../Labels/Labels";

function AddStockForm({ setIsModalOpen }) {

  const handleCloseModal = (e) => {
    e.preventDefault();
    setIsModalOpen(false);
  }

  const SubmitButton = () => {

    return (
      <>
        <button className="flex items-center px-3 py-2 text-sm gap-2 rounded-lg hover:cursor-pointer text-white bg-black font-semibold" type="submit" >
          <p>Create Stock Record</p>
        </button>
      </>

    )
  }



  return (
    <>
      <header className="mb-5">
        <section className="flex justify-between">
          <p className="font-semibold">Add New Stock Record</p>
          <button className="hover:cursor-pointer" onClick={handleCloseModal}>X</button>
        </section>
        {/* <section>
            <p className="text-gray-500">Create a new client profile</p>
          </section> */}
      </header>
      <section className="grid grid-cols-2 gap-y-2 gap-x-4 mb-5">
        <div className="space-y-0.5">
          <Labels.Labels text={"Product"} labelFor={"productId"} isRequired={true} />
          <select className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" name="productId">
            <option value=""> Sample</option>
          </select>

          {/* {productNameError && <Labels.ErrorLabel text={'Please enter a product name'} />} */}
        </div>
        <div className="space-y-0.5">
          <Labels.Labels text={"Storage"} labelFor={"storageId"} isRequired={true} />
          <select className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" name="storageId">
            <option value=""> Sample</option>
          </select>

          {/* {skuError && <Labels.ErrorLabel text={'Please enter sku'} />} */}
        </div>
      </section>

      <section className="grid grid-cols-3 gap-y-2 gap-x-4 mb-5">
        <div className="space-y-0.5">
          <Labels.Labels text={"Quantity"} labelFor={"quantity"} isRequired={true} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" type="text" name="quantity" id=""
            placeholder="0" />
        </div>
        <div className="space-y-0.5">
          <Labels.Labels text={"Min Threshold"} labelFor={"min_threshold"} isRequired={true} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" type="text" name="min_threshold" id=""
            placeholder="0" />
        </div>
        <div className="space-y-1.5">
          <Labels.Labels text={"Reorder Qty."} labelFor={"reorder_qty"} />
          <input className="
            bg-gray-100
            w-full focus:outline-3 focus:outline-gray-400 
            border-gray-300
            border rounded py-1 px-2
            placeholder:text-sm" type="text" name="reorder_qty" id=""
            placeholder="0" />
        </div>
      </section>

      <footer className="flex justify-end gap-2">
        <Buttons title={"Cancel"} action={'cancel'} event={handleCloseModal} />
        <SubmitButton />
        {/* <Buttons title={pending ? "Creating product" : "Add Product"} action={'add'} inForm={true} /> */}
      </footer>
    </>
  )
}


export default AddStockForm;