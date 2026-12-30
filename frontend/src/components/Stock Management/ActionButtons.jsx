
import { RiRefreshLine, RiDeleteBin6Line } from "react-icons/ri";
import { BsWrenchAdjustableCircle } from "react-icons/bs";
import { BiEdit } from "react-icons/bi";

function ActionButtons() {

  return (
    <div className=" flex items-center float-end">
      <div className="relative group hover:bg-gray-200 p-2 rounded-lg hover:cursor-pointer">
        <RiRefreshLine size={18} />
        <div className="absolute group-hover:block hidden top-9 -left-1.5">
          <button className="border border-gray-200 text-xs p-1 bg-white">Restock</button>
        </div>
      </div>

      <div className="relative group hover:bg-gray-200 p-2 rounded-lg hover:cursor-pointer">
        <BsWrenchAdjustableCircle size={18} />
        <div className="absolute group-hover:block hidden top-9 -left-1.5">
          <button className="border border-gray-200 text-xs p-1 bg-white">Adjust</button>
        </div>
      </div>

      <div className="relative group hover:bg-gray-200 p-2 rounded-lg hover:cursor-pointer">
        <BiEdit size={19} />
        <div className="absolute group-hover:block hidden top-9 left-0.5">
          <button className="border border-gray-200 text-xs p-1 bg-white">Edit</button>
        </div>
      </div>

      <div className="relative group hover:bg-gray-200 p-2 rounded-lg hover:cursor-pointer">
        <RiDeleteBin6Line size={19} color="red" />
        <div className="absolute group-hover:block hidden top-9 -left-1.5">
          <button className="border border-gray-200 text-xs p-1 bg-white">Delete</button>
        </div>
      </div>
    </div>
  )
}

export default ActionButtons;