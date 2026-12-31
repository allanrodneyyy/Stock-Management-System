import { useContext, useEffect, useRef, useState } from "react";
import Buttons from "../components/Buttons/Buttons";
import Subtitle from "../components/Subtitle/Subtitle";
import Title from "../components/Title/Title";
import AddProductModal from "../components/Products/AddProductModal.jsx";
import theads from '../utils/Pages/ProductsPage/ProductTHeads.jsx'
import { Slide, toast, ToastContainer } from "react-toastify";
import axios from "axios";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import DeleteProductModal from "../components/Products/DeleteProductModal.jsx";
import EditProductModal from "../components/Products/EditProductModal.jsx";
import CheckErrorStatus from "../utils/CheckErrorStatus.js";
import { ClipLoader } from "react-spinners";
import SearchProduct from "../components/Products/SearchProduct.jsx";
import { ProductsContext } from "../context/Products/ProductsContext.jsx";
import Paginate from "../components/Paginate.jsx";

function ProductsPage() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isBeingEdited, setIsBeingEdited] = useState(false);
  const [isBeingDeleted, setIsBeingDeleted] = useState(false);
  const addProductModalRef = useRef(null);
  const deleteProductFormRef = useRef(null);
  const editProductModalRef = useRef(null);
  const productIdRef = useRef(null);
  const productRef = useRef({});

  const { loadProducts, products, isLoading, setIsLoading, searchValue, pageNumber, setPageNumber, numberOfItems } = useContext(ProductsContext);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  }

  useEffect(() => {
    loadProducts();
  }, [])

  const deleteProduct = (id) => {
    setIsDeleteModalOpen(true);
    productIdRef.current = id;
  }

  const editProduct = async (id) => {
    setIsBeingEdited(true);
    productIdRef.current = id;
    const response = await axios.get(`/api/products/${id}`)
      .catch(({ status }) => {
        CheckErrorStatus(status, toast);
        setIsBeingEdited(false);
        productIdRef.current = null;
      });

    if (response) {
      productRef.current = response.data;
      setIsEditModalOpen(true);
      setIsBeingEdited(false);
      productIdRef.current = null;
    }
  }


  const handleClickOnPaginate = (page) => {
    const oldPage = pageNumber;

    if (oldPage !== page) {
      setPageNumber(page);
      loadProducts(searchValue, page);
    }
  }

  return (
    <section className="p-5 flex-1 space-y-5 bg-gray-50 w-1/2">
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
            pageNumber={pageNumber}
          />}
      </div>

      <SearchProduct setPageNumber={setPageNumber} />

      {/* TABLE FOR REGULAR VIEW */}
      <div className="sm:block overflow-x-auto bg-white h-content border border-gray-200">
        <table className="sm:w-full table-auto">
          <thead className="border-b border-gray-200 w-full ">
            <tr>
              {theads.normalView.map((thead) => {
                return (
                  <th key={thead.id} className={`text-sm sm:text-sm p-3.5 font-semibold ${thead.align}  `}>
                    {thead.name}
                  </th>)
              })}
            </tr>
          </thead>

          <tbody className=" ">
            {(!isLoading && products.length > 0) ?
              products.map((product) =>

                <tr key={product.id} className="border-b border-gray-200  text-sm hover:bg-gray-100">
                  <td className="p-3">
                    {product.product_name}
                  </td>
                  <td className="text-center p-3">
                    <button className="border px-2 border-gray-200 font-semibold rounded-lg">
                      {product.product_sku}
                    </button>
                  </td>
                  <td className="text-center p-3">
                    <button className="border px-2 text-xs border-gray-200 font-semibold bg-gray-200 rounded-lg ">
                      {product.product_category}
                    </button>
                  </td>
                  <td className=" text-left p-3">
                    {product.product_notes}
                  </td>
                  <td className="p-3">
                  </td>
                  <td className="p-3">
                  </td>
                  <td className="p-3 text-right">
                    <div className="space-x-1.5 ">
                      {isBeingEdited && productIdRef.current === product.id ?
                        <ClipLoader
                          color="#03110e"
                          size={14}
                          speedMultiplier={0.95}
                        /> : null}
                      <button className={`hover:cursor-pointer`}
                        onClick={() => editProduct(product.id)} disabled={isBeingEdited}>
                        <span>Edit</span>
                      </button>
                      {isBeingDeleted && productIdRef.current === product.id ?
                        <ClipLoader
                          color="#03110e"
                          size={14}
                          speedMultiplier={0.95}
                        /> : null}
                      <button className={`hover:cursor-pointer`}
                        onClick={() => deleteProduct(product.id)} disabled={isBeingDeleted}>
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>

              ) :
              !isLoading &&
              <tr className="">
                <td colSpan={7} className="border-b border-gray-200  text-sm p-2 text-center">
                  No products found
                </td>
              </tr>
            }

            {isLoading &&
              <tr className="">
                <td colSpan={7} className="p-2">
                  <Skeleton count={10} height={25} />
                </td>
              </tr>
            }

          </tbody>
          {products.length > 0 && <tfoot className="border-b border-gray-200">
            <tr>
              <td className="text-right p-2" colSpan={7} >
                <Paginate numberOfItems={numberOfItems} event={handleClickOnPaginate} pageNumber={pageNumber} />
              </td>
            </tr>
          </tfoot>}
        </table>
      </div >

      {
        isDeleteModalOpen &&
        <DeleteProductModal
          deleteProductFormRef={deleteProductFormRef}
          setIsDeleteModalOpen={setIsDeleteModalOpen}
          productIdRef={productIdRef}
          loadProducts={loadProducts}
          setIsBeingDeleted={setIsBeingDeleted}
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