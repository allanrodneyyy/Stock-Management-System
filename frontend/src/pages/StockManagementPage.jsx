import Title from "../components/Title/Title";
import Subtitle from "../components/Subtitle/Subtitle";
import Buttons from "../components/Buttons/Buttons";
import { CiSearch } from "react-icons/ci";
import theads from "../utils/Pages/StockManagement/StockTheads";
import ActionButtons from "../components/Stock Management/ActionButtons";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { useContext, useEffect } from "react";
import { ProductsContext } from '../context/Products/ProductsContext.jsx'

function StockManagementPage() {

  const { loadProducts, products, isLoading } = useContext(ProductsContext);
  // useEffect(() => {
  //   loadProducts();
  // }, [])

  return (
    <>
      <section className="p-5 flex-1 space-y-5 bg-gray-50 w-1/2">
        <div className="flex flex-row justify-between items-center flex-wrap gap-2">
          <div className="">
            <Title titleName={'Stock Management'} />
            <Subtitle subtitle={'Track and manage inventory across storages'} />
          </div>

          <Buttons action={'add'} title={'Add Stock Record'} />
        </div>

        <div className="flex justify-between flex-wrap items-center gap-2">
          <div className="w-full sm:w-2/4 border 
        border-gray-300 flex items-center px-2 py-1.5 gap-2 rounded-lg
        bg-gray-100 ">
            <CiSearch size={22} color="gray" />
            <input type="text" className="w-full outline-0 placeholder:text-sm" name="" id="" placeholder="Search product name, SKU, or storage..." />
          </div>
          <div className="flex gap-2 justify-around flex-1 sm:flex-none w-2/6">
            <select name="storage" className="px-4 py-1.5 border-gray-300 border rounded-lg bg-gray-100 sm:text-sm text-xs w-full">
              <option> All Stock </option>
              <option> Low Stock </option>
            </select>
            <select name="storage" className="px-4 py-1.5 border-gray-300 border rounded-lg bg-gray-100 sm:text-sm text-xs w-full">
              <option>All Storage</option>
            </select> <select name="storage" className="px-4 py-1.5 border-gray-300 border rounded-lg bg-gray-100 sm:text-sm text-xs w-full">
              <option> All Categories</option>
            </select>
          </div>

        </div>

        {/* TABLE FOR REGULAR VIEW */}
        <div className="sm:block overflow-x-auto bg-white h-content border border-gray-200">
          <table className="sm:w-full table-auto">
            <thead className="border-b border-gray-200 w-full ">
              <tr>
                {theads.map((thead) => (
                  <th key={thead.id} className={`text-sm sm:text-sm p-3 font-semibold ${thead.align}  `}>
                    {thead.name}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="">
              {(!isLoading && products.length > 0) ?
                products.map((product) =>
                  <tr key={product.id} className="border-b border-gray-200  text-sm hover:bg-gray-100">
                    <td className="p-3">
                      <div>
                        <p>{product.product_name}</p>
                        <p className="text-gray-500">{product.product_sku}</p>
                      </div>
                    </td>
                    <td className="text-left p-3">
                      Main Distribution Center
                    </td>
                    <td className="text-right p-3">
                      9
                    </td>
                    <td className="text-right p-3">
                      50
                    </td>
                    <td className="text-right p-3">
                      50
                    </td>
                    <td className="p-3">
                      <button className="border px-2 border-gray-200 font-semibold rounded-lg">
                        Normal
                      </button>
                    </td>
                    <td className="p-3 text-left">
                      20/12/2026
                    </td>
                    <td className="p-3 text-right ">
                      <ActionButtons />
                    </td>
                  </tr>
                ) :
                !isLoading &&
                <tr className="">
                  <td colSpan={8} className="border-b border-gray-200  text-sm p-2 text-center">
                    No products found
                  </td>
                </tr>
              }

              {isLoading &&
                <tr className="">
                  <td colSpan={8} className="p-2">
                    <Skeleton count={5} height={25} />
                  </td>
                </tr>
              }

            </tbody>
          </table>
        </div >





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




      </section >
    </>
  )
}


export default StockManagementPage;