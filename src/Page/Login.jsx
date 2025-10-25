import React, { use, useState } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link, useLocation, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Login = () => {
    const [error , setError] = useState("")
    const {logIn , googleSignIn} = use(AuthContext)
    const location = useLocation();
    const navigate = useNavigate();
  const handleLogIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email= form.email.value;
    const password = form.password.value;
    logIn(email,password).then((result)=>{
        const user = result.user;
        console.log(user)
        navigate(`${location.state? location.state :"/"}`)
    }).catch(error=>{
        const errorMessage = error.message
        setError(errorMessage)
    })
  };
  const handleGoogle=()=>{
    googleSignIn()
    .then((result)=>{
      const user= result.user ;
      console.log(user);
      toast.success("Google sign-in successful!");
      navigate(`${location.state? location.state :"/"}`)
    }).catch((error)=>{
       const errorMessage = error.message
        setError(errorMessage)
    })
  }
  return (
    <div className="bg-base-100 min-h-screen">
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        <div className="hero bg-base-100 min-h-screen">
          <div className="hero-content flex-col lg:flex-row-reverse">
            <div className="card bg-base-100 w-full max-w-sm md:max-w-md lg:max-w-lg shrink-0 shadow-2xl py-5">
              <h2 className="font-semibold text-2xl text-center">
                Login your account
              </h2>
              <form onSubmit={handleLogIn} className="card-body">
                <fieldset className="fieldset">
                  {/* email */}
                  <label className="label">Email</label>
                  <input
                    name="email"
                    type="email"
                    className="input"
                    placeholder="Email"
                    required
                  />
                  {/* password */}
                  <label className="label">Password</label>
                  <input
                    name="password"
                    type="password"
                    className="input"
                    placeholder="Password"
                    required
                  />
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  {error && <p className="text-red-600 ">{error}</p>}
                  <button className="btn btn-primary mt-4">Login</button>
                </fieldset>
                <button onClick={handleGoogle} className="btn btn-secondary btn-outline w-full ">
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
              </form>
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
