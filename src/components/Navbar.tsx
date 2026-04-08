import React from "react";
import { NavLink } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="flex items-center gap-1" aria-label="Principal">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `text-[13px] px-3 py-1.5 rounded-lg transition-colors ${
            isActive
              ? "bg-gray-900 text-white"
              : "text-gray-400 hover:text-gray-700 border border-gray-200"
          }`
        }
      >
        Inicio
      </NavLink>
      <NavLink
        to="/products"
        className={({ isActive }) =>
          `text-[13px] px-3 py-1.5 rounded-lg transition-colors ${
            isActive
              ? "bg-gray-900 text-white"
              : "text-gray-400 hover:text-gray-700 border border-gray-200"
          }`
        }
      >
        Productos
      </NavLink>
    </nav>
  );
};

export default Navbar;