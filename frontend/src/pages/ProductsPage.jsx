import Buttons from "../components/Buttons/Buttons";
import Subtitle from "../components/Subtitle/Subtitle";
import Title from "../components/Title/Title";
import { CiSearch } from "react-icons/ci";

function ProductsPage() {

  const theads = [{
    id: 0,
    name: 'Product Name',
    align: 'text-left'
  }, {
    id: 1,
    name: "SKU",
    align: 'text-center'
  }, {
    id: 2,
    name: "Category"
  }, {
    id: 3,
    name: "Description"
  }, {
    id: 4,
    name: "Total Stock",
    align: 'text-right'
  }, {
    id: 5,
    name: "Location",
    align: 'text-right'
  }, {
    id: 6,
    name: "Actions"
  }]

  return (
    <section className="w-full p-5 space-y-3 bg-gray-100">
      <div className="flex flex-row justify-between items-center flex-wrap gap-2">
        <div className="">
          <Title titleName={'Products'} />
          <Subtitle subtitle={'Manage your product'} />
        </div>

        <Buttons action={'add'} title={'Add Product'} />
      </div>

      <div className="">
        <div className="w-[70%] sm:w-[30%] border 
        border-gray-300 flex items-center px-2 py-1.5 gap-2 rounded-lg
        bg-gray-200">
          <CiSearch size={22} color="gray" />
          <input type="text" className="w-full outline-0 placeholder:text-sm" name="" id="" placeholder="Search products..." />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="sm:w-full border border-gray-200  bg-white">
          <thead className=" border-b-gray-200">
            <tr className="">
              {theads.map((thead) =>
                <th className={`${thead?.align} font-semibold text-sm p-2`} key={thead.id}>{thead.name}</th>
              )}
            </tr>
          </thead>
          <tbody>
          </tbody>
        </table>
      </div>
    </section>
  )
}


export default ProductsPage;