import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "btn btn-outline border-[#23BE0A] text-[#23BE0A] font-semibold px-4"
              : "text-base font-normal text-gray-600 hover:text-[#23BE0A]"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/readList"
          className={({ isActive }) =>
            isActive
              ? "btn btn-outline border-[#23BE0A] text-[#23BE0A] font-semibold px-4"
              : "text-base font-normal text-gray-600 hover:text-[#23BE0A]"
          }
        >
          Listed Books
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/pagesToRead"
          className={({ isActive }) =>
            isActive
              ? "btn btn-outline border-[#23BE0A] text-[#23BE0A] font-semibold px-4"
              : "text-base font-normal text-gray-600 hover:text-[#23BE0A]"
          }
        >
          Pages to Read
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="max-w-7xl mx-auto">
      <div className="navbar bg-base-100 px-4 lg:px-12 py-4">
        <div className="navbar-start">
          <a
            href="/"
            className="text-2xl font-bold text-[#131313] cursor-pointer"
          >
            Boi Poka
          </a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-4">{links}</ul>
        </div>

        <div className="navbar-end">
          <div className="hidden lg:flex gap-3">
            <button className="btn bg-[#23BE0A] hover:bg-[#1fa809] text-white px-6 min-h-0 h-12 rounded-md border-none capitalize">
              Sign In
            </button>
            <button className="btn bg-[#59C6D2] hover:bg-[#4ab0ba] text-white px-6 min-h-0 h-12 rounded-md border-none capitalize">
              Sign Up
            </button>
          </div>

          <div className="dropdown dropdown-end lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-4 shadow-xl bg-base-100 rounded-box w-52 gap-2 border border-gray-100"
            >
              {links}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
