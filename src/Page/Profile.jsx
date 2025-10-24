import React, { use } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";

const Profile = () => {
  const { user  } = use(AuthContext);
  console.log(user);
  return (
    <div>
      <header>
        <Navbar></Navbar>
      </header>
      <main className="m-6 md:p-5">
        <div className="flex gap-5 items-center">
            <img className="w-20 md:w-25 h-20 md:h-25 rounded-full" src={user.photoURL} alt="" />
            <div >
                <p className="fredoka-font text-2xl md:text-3xl text-black">{user.displayName}</p>
            <p className="poppins-font text-sm text-secondary">{user.email} ( {user.emailVerified ? "Verified" : "Not Verified"})</p>
            </div>
            
        </div>
        <div className="border-t border-dashed border-base-300 mt-3"></div>
        <div className="mt-5 flex flex-col gap-3">
          <p className="text-xl font-semibold text-secondary">User Info :</p>  
            <p className="text-sm font-semibold poppins-font ">UID : <span className="font-normal fredoka-font ml-3 text-accent"> #{user.uid}</span></p>
            <p className="text-sm font-semibold poppins-font ">Profile Created : <span className="font-normal fredoka-font ml-3 ">{user.metadata.creationTime}</span> </p>
            <p className="text-sm font-semibold poppins-font ">Last Sign In : <span className="font-normal fredoka-font ml-3 ">{user.metadata.lastSignInTime}</span> </p>
        </div>
        <div className="mt-5 text-center">
           <Link
            to={`/`}
            className="btn btn-secondary  "
          >
            Back to Home
          </Link> 
        </div>
         
      </main>
      <footer className='px-5 md:px-8'>
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default Profile;
