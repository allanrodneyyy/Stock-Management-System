import { useNavigate } from "react-router";
import { header_navigation } from "../utils/navigation/header_navigation";


function Aside({ showHamburgerIcon, setShowHamburgerIcon }) {

  const navigate = useNavigate();


  const handleNavigate = (link, id) => {
    navigate(link);
    setShowHamburgerIcon(false);
  }

  function NavItem() {
    return (
      <div className="flex-1">
        {header_navigation.map((nav) =>
          <p key={nav.id} className="
            flex items-center gap-3
            rounded-xl
            px-2 py-4
            hover:cursor-pointer
            hover:bg-blue-50"
            onClick={() => handleNavigate(nav.link, nav.id)}
          >
            {nav?.icon}
            {nav.name}
          </p>
        )}
      </div>
    )
  }

  return (
    <>
      <aside className=" 
        flex-col
        hidden lg:flex
        top-13
        px-5 py-5 
        min-h-screen 
        border-r-gray-300 border-r 
        z-30 bg-white w-1/6">
        <div className="flex flex-col">
          <NavItem />
        </div>
      </aside>

      {showHamburgerIcon &&
        <aside className=" 
        lg:hidden flex flex-col
        absolute
        px-5 py-5 
        min-h-screen 
        border-r-gray-300 border-r 
        z-30 bg-white w-[80%] " >
          <div className="flex flex-col">
            <NavItem />
          </div>

        </aside >}
    </>
  )

}


export default Aside;