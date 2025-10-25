import React, { use } from "react";
import { Link, NavLink } from "react-router";
import logoImg from "../assets/logo.png";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";
import Loading from "../Page/Loading";
const Navbar = () => {
  const { user, logOut, loading } = use(AuthContext);
  const handleLogOut = () => {
    logOut()
      .then(() => {
        toast.success("Logged out successfully!", {
          position: "top-right",
          autoClose: 2000, // 2 seconds
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="navbar bg-base-100  px-5 md:px-8 ">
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
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow fredoka-font "
          >
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/profile">Profile</NavLink>
            </li>
            <li>
              <NavLink to="/wishlist">Wishlist</NavLink>
            </li>
          </ul>
        </div>
        <Link
          to="/"
          className="flex items-center logo  text-primary  text-2xl font-bold"
        >
          <img className="w-15" src={logoImg} alt="" />{" "}
          <span className="">ToyTopia</span>{" "}
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex fredoka-font text-secondary font-semibold">
        <ul className=" menu menu-horizontal px-1 ">
          {" "}
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/profile">Profile</NavLink>
          </li>
          <li>
            <NavLink to="/wishlist">Wishlist</NavLink>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        {/* laptop Buttons */}
        <div className="hidden md:flex gap-5 fredoka-font">
          {loading ? (
            <span className="loading loading-bars text-primary loading-xl"></span>
          ) : user ? (
            <>
              <div
                className="tooltip tooltip-bottom tooltip-secondary font-semibold fredoka-font "
                data-tip={user.displayName}
              >
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-10 h-10 rounded-full cursor-pointer"
                />
              </div>
              <button
                onClick={handleLogOut}
                className="btn btn-primary outline-0 shadow-none"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/auth/login"
                className="btn btn-primary outline-0 shadow-none"
              >
                Login
              </NavLink>
              <NavLink
                to="/auth/register"
                className="btn btn-primary outline-0 shadow-none"
              >
                Register
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile Dropdown */}

        <div className="dropdown md:hidden fredoka-font">
          <label tabIndex={0} className="btn btn-primary outline-0 shadow-none">
            Menu
          </label>
          <ul
            tabIndex={0}
            className="dropdown-content menu p-0 shadow bg-base-100 rounded-box mt-2 min-w-max"
          >
            {loading ? (
              <span className="loading loading-bars text-primary loading-xl"></span>
            ) : user ? (
              <>
                {" "}
                <div className="flex flex-col justify-center items-center gap-3">
                  <div
                    className="tooltip tooltip-left tooltip-secondary font-semibold fredoka-font "
                    data-tip={user.displayName}
                  >
                    <img
                      src={user.photoURL}
                      alt="User"
                      className="  w-10 h-10 rounded-full cursor-pointer "
                    />
                  </div>
                  <button
                    onClick={handleLogOut}
                    className="btn m-0.5 btn-primary outline-0 shadow-none"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <NavLink
                  to="/auth/login"
                  className="btn btn-primary outline-0 shadow-none"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/auth/register"
                  className="btn btn-primary outline-0 shadow-none"
                >
                  Register
                </NavLink>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
