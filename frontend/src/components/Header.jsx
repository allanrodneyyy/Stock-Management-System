import { header_navigation } from "../utils/navigation/header_navigation";
import { GiHamburgerMenu } from "react-icons/gi";

function Header({ setShowHamburgerIcon }) {
  return (
    <div className="absolute flex items-center 
    justify-between border border-b-gray-400 p-3
    top-0 left-0 right-0">
      <p>Society Coffee Co.</p>
      <button className="sm:hidden block"
        onClick={() => setShowHamburgerIcon(prev => !prev)}>
        <GiHamburgerMenu />
      </button>


    </div>
  )
}


export default Header;