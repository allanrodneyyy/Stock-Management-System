import { header_navigation } from "../utils/navigation/header_navigation";

function Aside({ showHamburgerIcon }) {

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
          {header_navigation.map((nav) =>
            <p className="p-2 
            hover:cursor-pointer">
              {nav.name}
            </p>
          )}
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
            {header_navigation.map((nav) =>
              <p>{nav.name}</p>
            )}
          </div>

        </aside >
      }
    </>
  )

}


export default Aside;