import React from "react";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";
import { Link } from "react-router";
import { FcGoogle } from "react-icons/fc";

const Register = () => {
  return (
    <div>
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
              <h2 className="text-2xl font-semibold text-center">
                Register your account{" "}
              </h2>
              <div className="card-body">
                <fieldset className="fieldset">
                  {/* name */}
                  <label className="label">Name</label>
                  <input
                    name="name"
                    type="text"
                    className="input"
                    placeholder="Name"
                    required
                  />

                  {/* PhotoURL */}
                  <label className="label">PhotoURL</label>
                  <input
                    name="photo"
                    type="text"
                    className="input"
                    placeholder="PhotoURL"
                    required
                  />
                  {/* email */}
                  <label className="label">Email</label>
                  <input
                    name="email"
                    type="email"
                    className="input"
                    placeholder="Email"
                    required
                  />
                  {/* pass */}
                  <label className="label">Password</label>
                  <input
                    name="password"
                    type="password"
                    className="input"
                    placeholder="Password"
                    required
                  />

                  <button className="btn btn-neutral mt-4">Login</button>
                </fieldset>

                <button className="btn btn-secondary btn-outline w-full ">
                  <FcGoogle size={24} /> Login with Google
                </button>
                <p>
                  Already have an account?
                  <Link to="/auth/login" className="text-secondary underline">
                    Login
                  </Link>{" "}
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

export default Register;
