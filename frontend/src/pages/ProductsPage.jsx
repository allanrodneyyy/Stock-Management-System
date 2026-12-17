import { useRef, useState } from "react";
import Buttons from "../components/Buttons/Buttons";
import Subtitle from "../components/Subtitle/Subtitle";
import Title from "../components/Title/Title";
import { CiSearch } from "react-icons/ci";
import AddProductModal from "../components/Modals/ProductsPage/AddProductModal.jsx";
import theads from "../utils/ProductsPage/theads";
import { Slide, ToastContainer } from "react-toastify";

function ProductsPage() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const addProductModalRef = useRef(null);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  }


  return (
    <section className="p-5 flex-1 space-y-5 bg-gray-100">
      <div className="flex flex-row justify-between items-center">
        <div className="">
          <Title titleName={'Products'} />
          <Subtitle subtitle={'Manage your product'} />
        </div>

        <Buttons action={'add'} title={'Create Product'} event={handleOpenModal} />

        {/* <button onClick={() => { setIsModalOpen(true); addProductModalRef.current.showModal() }}>Add</button> */}

        {isModalOpen && <AddProductModal addProductModalRef={addProductModalRef} setIsModalOpen={setIsModalOpen} />}
      </div>

      <div className="">
        <div className="w-10/12 sm:w-1/4 border 
        border-gray-300 flex items-center px-2 py-1.5 gap-2 rounded-lg
        bg-gray-200">
          <CiSearch size={22} color="gray" />
          <input type="text" className="w-full outline-0 placeholder:text-sm" name="" id="" placeholder="Search products..." />
        </div>
      </div>


      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />




    </section>
  )
}


export default ProductsPage;