import { MdOutlineDashboard } from "react-icons/md";
import { MdOutlineWarehouse } from "react-icons/md";
import { LuBox } from "react-icons/lu";
import { BsBoxSeam } from "react-icons/bs";
import { SlSocialDropbox } from "react-icons/sl";

export const header_navigation = [{
  id: 0,
  name: 'Dashboard',
  link: '/',
  icon: <MdOutlineDashboard size={22} />
}, {
  id: 1,
  name: 'Storage',
  link: '/storage',
  icon: <MdOutlineWarehouse size={22} />
}, {
  id: 2,
  name: 'Products',
  link: 'products',
  icon: <BsBoxSeam size={20} />
}, , {
  id: 3,
  name: 'Stock Management',
  link: '/stock_management',
  icon: <SlSocialDropbox size={22} />
}]