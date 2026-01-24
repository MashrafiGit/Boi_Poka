import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            isActive ? "btn btn-outline text-[#23BE0A] font-semibold" : "text-base font-normal text-gray-600"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/readList" 
          className={({ isActive }) => 
            isActive ? "btn btn-outline text-[#23BE0A] font-semibold" : "text-base font-normal text-gray-600"
          }
        >
          Listed Books
        </NavLink>
      </li>
      <li>
        <NavLink 
          to="/pagesToRead" 
          className={({ isActive }) => 
            isActive ? "btn btn-outline text-[#23BE0A] font-semibold" : "text-base font-normal text-gray-600"
          }
        >
          Pages to Read
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100 px-4 lg:px-12 py-4">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 gap-2">
            {links}
          </ul>
        </div>
        <a className="text-2xl font-bold text-[#131313] cursor-pointer">Book Vibe</a>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-4">
          {links}
        </ul>
      </div>

      <div className="navbar-end gap-3">
        <button className="btn bg-[#23BE0A] hover:bg-[#1fa809] text-white px-6 min-h-0 h-12 rounded-md">Sign In</button>
        <button className="btn bg-[#59C6D2] hover:bg-[#4ab0ba] text-white px-6 min-h-0 h-12 rounded-md">Sign Up</button>
      </div>
    </div>
  );
};

export default Navbar;