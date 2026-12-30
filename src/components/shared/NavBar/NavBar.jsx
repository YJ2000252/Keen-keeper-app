import { Link, NavLink } from "react-router-dom";
import { FiHome, FiClock, FiBarChart2 } from "react-icons/fi";
import Logo from "../../../assets/logo.png"

const NavBar = () => {

  const navLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `btn btn-sm flex items-center gap-1 hover:shadow-lg ${
              isActive
                ? "bg-[#244D3F] text-white"
                : "bg-white text-black"
            }`
          }
        >
          <FiHome size={16} />
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/timeline"
          className={({ isActive }) =>
            `btn btn-sm flex items-center gap-1 hover:shadow-lg ${
              isActive
                ? "bg-[#244D3F] text-white"
                : "bg-white text-black"
            }`
          }
        >
          <FiClock size={16} />
          Timeline
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/stats"
          className={({ isActive }) =>
            `btn btn-sm flex items-center gap-1 hover:shadow-lg ${
              isActive
                ? "bg-[#244D3F] text-white"
                : "bg-white text-black"
            }`
          }
        >
          <FiBarChart2 size={16} />
          Stats
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-white shadow-sm sticky top-0 z-50 px-2 md:px-4">
      <div className="navbar-start">
        <Link to="/">
          <img src={Logo} alt="logo" className="w-24 md:w-40" />
        </Link>
      </div>

      <div className="navbar-end">
        <ul className="menu menu-horizontal px-0 pr-1 md:pr-3 flex gap-1 md:gap-2">
          {navLinks}
        </ul>
      </div>

    </div>
  );
};

export default NavBar;