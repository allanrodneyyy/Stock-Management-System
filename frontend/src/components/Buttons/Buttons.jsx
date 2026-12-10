import { MdAdd } from "react-icons/md";

function Buttons({ title, action }) {
  let icon = '';
  let baseStyle = 'flex items-center px-3 py-2 text-sm gap-4 rounded-lg'

  if (action == 'add') {
    icon = <MdAdd />
    baseStyle += " text-white bg-black font-semibold"
  }



  return (
    <button className={`${baseStyle}`}>
      {icon}
      {title}
    </button>
  )
}

export default Buttons;