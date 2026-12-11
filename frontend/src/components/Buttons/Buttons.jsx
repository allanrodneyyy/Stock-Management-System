import { MdAdd } from "react-icons/md";

function Buttons({ title, action, handleOpenModal }) {
  let icon = '';
  let baseStyle = 'flex items-center px-3 py-2 text-sm gap-4 rounded-lg hover:cursor-pointer'

  if (action == 'add') {
    icon = <MdAdd />
    baseStyle += " text-white bg-black font-semibold"
  }
  else if (action == 'cancel') {
    baseStyle += " text-black bg-white font-semibold border-gray-300 border px-2"
  }




  return (
    <button className={`${baseStyle}`}
      onClick={(e) => { e.preventDefault(); handleOpenModal() }}>
      {icon}
      {title}
    </button>
  )
}

export default Buttons;