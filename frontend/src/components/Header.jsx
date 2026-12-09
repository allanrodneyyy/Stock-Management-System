import { header_navigation } from "../utils/navigation/header_navigation";
import { RxHamburgerMenu } from "react-icons/rx";

function Header({ setShowHamburgerIcon }) {


  function Title() {
    return (
      <p className="font-bold">Society Coffee Co.</p>
    )
  }


  return (
    <header className="w-full border border-gray-300 bg-white p-3.5">
      <div className="hidden sm:flex justify-between items-center">
        <Title />
        <p>Icon</p>
      </div>

      <div className="sm:hidden flex gap-2">
        <button className="sm:hidden block"
          onClick={() => setShowHamburgerIcon(prev => !prev)}>
          <RxHamburgerMenu />
        </button>
        <Title />
      </div>
    </header>

  )
}


export default Header;