import { ClipLoader } from "react-spinners";
import { CiSearch } from "react-icons/ci";
import { MdKeyboardReturn } from "react-icons/md";
import { useContext, useState } from "react";
import { ProductsContext } from "../../context/Products/ProductsContext";

function SearchProduct() {

  const { loadProducts, setSearchValue, searchValue, pageNumber } = useContext(ProductsContext);
  const [isSearching, setIsSearching] = useState(false);
  const [searchingLoading, setIsSearchingLoading] = useState(false);

  const searchProduct = async (e) => {
    const search = e.target.value.trim();
    const prevSearch = searchValue;
    setIsSearching(true);
    setSearchValue(search);

    if (e.key === 'Enter' && search !== "") {
      setIsSearchingLoading(true);
      await loadProducts(search, pageNumber);
      disableLoadingAndHideEnterIcon();
    } else if (search === "" && prevSearch !== "") {
      setIsSearchingLoading(true);
      await loadProducts('', pageNumber);
      disableLoadingAndHideEnterIcon();
    } else {
      setIsSearching(search.trim() !== "");
    }

  }

  const disableLoadingAndHideEnterIcon = () => {
    setIsSearchingLoading(false);
    setIsSearching(false);
  }

  return (
    <div className="flex items-center gap-2">
      <div className="w-sm lg:w-md max-w-md border 
        border-gray-300 flex items-center px-2 py-1.5 gap-2 rounded-lg
        bg-gray-100">
        <CiSearch size={22} color="gray" />
        <input type="text" className="w-full outline-0 placeholder:text-sm text-xs sm:text-sm"
          name="" id=""
          placeholder="Search product name or sku..."
          onKeyUp={searchProduct}
          defaultValue={searchValue}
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