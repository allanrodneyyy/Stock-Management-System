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
      <>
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
      </>
    )
  }

  return (
    <>

      <aside className="absolute 
         flex-col
         hidden sm:flex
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
        <aside className="absolute 
        sm:hidden flex flex-col
        top-13
        px-5 py-5 
        min-h-screen 
        border-r-gray-300 border-r 
        z-30 bg-white w-[80%] " >
          <div className="flex flex-col">
            <NavItem />
          </div>

        </aside >
      }
    </>
  )

}


export default Aside;