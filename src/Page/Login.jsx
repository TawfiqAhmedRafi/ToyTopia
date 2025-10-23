import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link } from "react-router";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  return (
    <div className="bg-base-100 min-h-screen">
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <div className="hero bg-base-100 min-h-screen">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
              <h2 className="font-semibold text-2xl text-center">
                Login your account
              </h2>
              <div className="card-body">
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input type="email" className="input" placeholder="Email" />
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Password"
                  />
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button className="btn btn-neutral mt-4">Login</button>
                </fieldset>
                <button className="btn btn-secondary btn-outline w-full ">
                  <FcGoogle size={24} /> Login with Google
                </button>
                <p>
                  Don't have an Account?{" "}
                  <Link
                    className="text-secondary underline"
                    to="/auth/register"
                  >
                    Register
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="px-5 md:px-8">
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default Login;
