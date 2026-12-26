import { MdAdd } from "react-icons/md";
import { useFormStatus } from 'react-dom';

function Buttons({ action, title, event, inForm }) {

  // const status = useFormStatus();

  let icon = '';
  let baseStyle = 'flex items-center px-3 py-2 sm:text-sm text-xs gap-4 rounded-lg hover:cursor-pointer'

  if (action == 'add') {
    icon = <MdAdd />
    baseStyle += " text-white bg-black font-semibold"
  }
  else if (action == 'cancel') {
    baseStyle += " text-black bg-white font-semibold border-gray-300 border px-2"
  }


  return (
    <button className={`${baseStyle}`} type="submit"
      onClick={(e) => { e.preventDefault(); event(e) }}>
      {icon}
      {title}
    </button >
  )
}

export default Buttons;