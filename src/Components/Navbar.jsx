import React from "react";
import { Link } from "react-router";
import logoImg from "../assets/logo.png";
const Navbar = () => {
  const links = (
    <>
      <li>
        <a>Home</a>
      </li>
      <li>
        <a>Profile</a>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm px-5 md:px-8 ">
      <div className="navbar-start ">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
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
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to="/" className="flex items-center logo  text-primary  text-2xl font-bold">
          <img className="w-15" src={logoImg} alt="" />{" "}
          <span className="">ToyTopia</span>{" "}
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      {/* <div tabIndex="-1" className="navbar-end flex gap-5 ">
        <a className="btn  btn-primary outline-0 shadow-none">Login</a>
        <a className="btn  btn-primary outline-0 shadow-none">Register</a>
      </div> */}
      <div className="navbar-end">
        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-5">
          <a className="btn btn-primary outline-0 shadow-none">Login</a>
          <a className="btn btn-primary outline-0 shadow-none">Register</a>
        </div>

        {/* Mobile Dropdown */}
        <div className="dropdown md:hidden">
          <label tabIndex={0} className="btn btn-primary outline-0 shadow-none">
            Menu
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-32 mt-2"
          >
            <li>
              <a>Login</a>
            </li>
            <li>
              <a>Register</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
