import { FaTruck, FaHome, FaUsers, FaClipboardList } from "react-icons/fa";

function Sidebar() {
  return (
   <div className="w-64 h-screen gradient-bg text-white fixed shadow-2xl">

      
      <h1 className="text-2xl font-bold p-5 border-b border-gray-800">
        Cargo Admin
      </h1>

      <ul className="p-5 space-y-6">

       <li className="menu-item">


          <FaHome />
          Dashboard
        </li>

        <li className="menu-item">

          <FaClipboardList />
          Orders
        </li>

        <li className="menu-item">

          <FaTruck />
          Drivers
        </li>

        <li className="menu-item">

          <FaUsers />
          Customers
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;
