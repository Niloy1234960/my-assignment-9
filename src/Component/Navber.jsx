import React from "react";
import { Link } from "react-router";

const Navber = () => {
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns=""
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Home</a>
              </li>

              <li>
                <a>Item 3</a>
              </li>
            </ul>
          </div>
          <Link to="/">
            <div className="btn btn-ghost text-xl  w-15 ml-15">
              <img src="https://i.ibb.co/rGCnQVVT/logo.png" alt="" />{" "}
              <span className="text-[#632EE3]">HERO.IO</span>
            </div>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li className="font-bold">
              <Link to="/">Home</Link>
            </li>

            <li className="font-bold">
              <Link to="/Products">Apps</Link>
            </li>
            <li className="font-bold">
              <Link to="/Wishlist">Installation</Link>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-medium px-4 py-2 rounded-lg" href="https://github.com/" target="blank">
            <img src="https://i.ibb.co/k6Mxr6yD/download.png" alt="GitHub" className="w-5 h-5" />
            Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navber;
