import { ClipLoader } from "react-spinners";
import { CiSearch } from "react-icons/ci";
import { MdKeyboardReturn } from "react-icons/md";
import { useContext, useState } from "react";
import { ProductsContext } from "../../context/Products/ProductsContext";

function SearchProduct() {

  const { loadProducts } = useContext(ProductsContext);
  const [isSearching, setIsSearching] = useState(false);
  const [searchingLoading, setIsSearchingLoading] = useState(false);

  const searchProduct = async (e) => {
    let searchValue = e.target.value;
    setIsSearching(true);

    if (e.key === 'Enter' && searchValue != '') {
      setIsSearchingLoading(true);
      await loadProducts(searchValue);
      disableLoadingAndHideEnterIcon();

    } else if (searchValue === '') {
      setIsSearchingLoading(true);
      await loadProducts(searchValue);
      disableLoadingAndHideEnterIcon();
    }
  }

  const disableLoadingAndHideEnterIcon = () => {
    setIsSearchingLoading(false);
    setIsSearching(false);
  }

  return (
    <div className="flex items-center gap-2">
      <div className="w-10/12 sm:w-1/4 border 
        border-gray-300 flex items-center px-2 py-1.5 gap-2 rounded-lg
        bg-gray-100">
        <CiSearch size={22} color="gray" />
        <input type="text" className="w-full outline-0 placeholder:text-sm text-xs sm:text-sm"
          name="" id=""
          placeholder="Search product name or sku..."
          onKeyUp={searchProduct}
        />
        {/* <button className="text-xs border border-gray-300 px-1 py-0.5">Enter</button> */}
        {isSearching && <MdKeyboardReturn />}

      </div>

      {searchingLoading &&
        <ClipLoader
          color="#03110e"
          size={14}
          speedMultiplier={0.95}
        />}
    </div>
  )
}

export default SearchProduct;