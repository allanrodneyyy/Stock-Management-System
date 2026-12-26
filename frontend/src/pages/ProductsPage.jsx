import { useEffect, useRef, useState } from "react";
import Buttons from "../components/Buttons/Buttons";
import Subtitle from "../components/Subtitle/Subtitle";
import Title from "../components/Title/Title";
import { CiSearch } from "react-icons/ci";
import AddProductModal from "../components/Modals/ProductsPage/AddProductModal.jsx";
import theads from "../utils/ProductsPage/theads";
import { Slide, toast, ToastContainer } from "react-toastify";
import axios from "axios";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import DeleteProductModal from "../components/Modals/ProductsPage/DeleteProductModal.jsx";
import EditProductModal from "../components/Modals/ProductsPage/EditProductModal.jsx";
import BAD_GATEWAY from "../utils/toast/ErrorMessages.jsx";

function ProductsPage() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [isBeingDeleted, setIsBeingDeleted] = useState(false);
  const addProductModalRef = useRef(null);
  const deleteProductFormRef = useRef(null);
  const editProductModalRef = useRef(null);
  const productIdRef = useRef(null);
  const productRef = useRef({});

  const handleOpenModal = () => {
    setIsModalOpen(true);
  }

  const loadProducts = async () => {
    const response = await axios.get('/api/products/')
      .catch(({ status }) => {
        if (status === 502)
          toast.error(BAD_GATEWAY);
      });


    if (response) {
      setIsLoading(false);
      setProducts(response.data);
    }
  }

  useEffect(() => {
    loadProducts();
  }, [])

  const deleteProduct = (id) => {
    setIsDeleteModalOpen(true);
    productIdRef.current = id;
  }

  const editProduct = async (id) => {
    const response = await axios.get(`/api/products/${id}`)
      .catch(({ status }) => {
        if (status === 502)
          toast.error(BAD_GATEWAY);
      });

    if (response) {
      productRef.current = response.data;
      setIsEditModalOpen(true);
    }

  }


  return (
    <section className="p-5 flex-1 space-y-5 bg-gray-100">
      <div className="flex flex-row justify-between items-center">
        <div className="">
          <Title titleName={'Products'} />
          <Subtitle subtitle={'Manage your product'} />
        </div>

        <Buttons action={'add'} title={'Create Product'} event={handleOpenModal} />

        {isModalOpen &&
          <AddProductModal
            addProductModalRef={addProductModalRef}
            setIsModalOpen={setIsModalOpen}
            setProducts={setProducts}
          />}
      </div>

      <div className="">
        <div className="w-10/12 sm:w-1/4 border 
        border-gray-300 flex items-center px-2 py-1.5 gap-2 rounded-lg
        bg-gray-200">
          <CiSearch size={22} color="gray" />
          <input type="text" className="w-full outline-0 placeholder:text-sm" name="" id="" placeholder="Search products..." />
        </div>
      </div>

      {/* TABLE FOR REGULAR VIEW */}
      <div className="sm:block overflow-x-auto bg-white">
        <table className="sm:w-full table-auto h-full ">
          <thead className="border border-gray-200 w-full ">
            <tr>
              {theads.normalView.map((thead) => {
                return (
                  <th key={thead.id} className={`text-sm sm:text-sm p-2 ${thead.align}  `}>
                    {thead.name}
                  </th>)
              })}
            </tr>
          </thead>
          <tbody className="border border-gray-200 ">
            {!isLoading && products.map((product) =>
              <tr key={product.id} className={`${Number(isBeingDeleted) === Number(product.id) ? 'bg-gray-300' : 'bg-white'}
              border-b border-gray-200  text-sm hover:bg-gray-100`
              } >
                <td className="p-3">
                  {product.product_name}
                </td>
                <td className="text-center">
                  <button className="border px-2 border-gray-200 font-semibold rounded-lg">
                    {product.product_sku}
                  </button>
                </td>
                <td className="text-center ">
                  <button className="border px-2 text-xs border-gray-200 font-semibold bg-gray-200 rounded-lg ">
                    {product.product_category}
                  </button>
                </td>
                <td className="p-2">
                  {product.product_notes}
                </td>
                <td className="p-2">
                </td>
                <td className="p-2">
                </td>
                <td className="p-2 text-right">
                  <div className="space-x-1.5">
                    <button className="hover:cursor-pointer" onClick={() => editProduct(product.id)}>Edit</button>
                    <button className="hover:cursor-pointer" onClick={() => deleteProduct(product.id)}> Delete</button>
                  </div>

                </td>

              </tr>

            )}

            {isLoading &&
              <tr className="">
                <td colSpan={7} className="p-2">
                  <Skeleton count={5} height={25} />
                </td>
              </tr>
            }

          </tbody>
        </table>


      </div >

      {
        isDeleteModalOpen &&
        <DeleteProductModal
          deleteProductFormRef={deleteProductFormRef}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          productIdRef={productIdRef}
          loadProducts={loadProducts}
        />
      }

      {
        isEditModalOpen &&
        <EditProductModal
          editProductModalRef={editProductModalRef}
          setIsEditModalOpen={setIsEditModalOpen}
          productRef={productRef}
          loadProducts={loadProducts}
        />
      }



      {/*
        TABLE FOR MOBILE VIEW
      */}
      {/* <div className="block sm:hidden overflow-x-auto w-full">
        <table className="w-full table-auto">
          <thead className="border border-gray-200 w-full">
            <tr>
              {theads.mobileView.map((thead) => {
                return (
                  <th key={thead.id} className={`text-sm sm:text-sm p-1 ${thead.align}`}>
                    {thead.name}
                  </th>)
              })}
            </tr>
          </thead>
          <tbody className="border border-gray-200">
            {!isLoading && products.map((product) =>
              <tr key={product.id} className="border-b border-gray-200  text-sm hover:bg-gray-100" >
                <td className="p-2">
                  {product.product_name}
                </td>
                <td className="text-center">
                  <button className="border px-2 border-gray-200 font-semibold rounded-lg">
                    {product.product_sku}
                  </button>
                </td>
                <td className="p-2">
                </td>
                <td className="p-2 text-right">
                  <div className="space-x-1.5">
                    <button className="hover:cursor-pointer">Edit</button>
                    <button className="hover:cursor-pointer"> Delete</button>
                  </div>

                </td>

              </tr>

            )}

            {isLoading &&
              <tr className="">
                <td colSpan={4} className="p-2">
                  <Skeleton count={5} height={25} />
                </td>
              </tr>
            }
          </tbody>

        </table>

      </div > */}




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
        className={'z-50'}
      />
    </section >
  )
}


export default ProductsPage;