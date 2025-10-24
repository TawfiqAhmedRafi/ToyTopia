import React, { use } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { AuthContext } from "../Provider/AuthProvider";
import { Link } from "react-router";
import swal from "sweetalert";
const Profile = () => {
  const { user, updateUser, setUser } = use(AuthContext);
  console.log(user);
  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    console.log(name, photo);
    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
      })
      .catch((error) => console.log(error));
    swal({
      title: "Success!",
      text: "Profile Updated successfully 🎉",
      icon: "success",
      button: "OK",
    });
    e.target.reset();
  };
  return (
    <div>
      <header>
        <Navbar></Navbar>
      </header>
      <main className="m-6 md:p-5">
        <div className="flex gap-5 items-center">
          <img
            className="w-20 md:w-25 h-20 md:h-25 rounded-full"
            src={user.photoURL}
            alt=""
          />
          <div>
            <p className="fredoka-font text-2xl md:text-3xl text-black">
              {user.displayName}
            </p>
            <p className="poppins-font text-sm text-secondary">
              {user.email}{" "}
              <span
                className={
                  user.emailVerified ? "text-green-600" : "text-red-600"
                }
              >
                ( {user.emailVerified ? "Verified" : "Not Verified"})
              </span>{" "}
            </p>
          </div>
        </div>
        <div className="border-t border-dashed border-base-300 mt-3"></div>
        <div className="flex flex-col md:flex-row justify-between items-center mt-5 gap-5">
          <div className="mt-5 flex flex-col gap-3">
            <p className="text-xl font-semibold text-secondary">User Info :</p>
            <p className="text-sm font-semibold poppins-font ">
              UID :{" "}
              <span className="font-normal fredoka-font ml-3 text-accent">
                {" "}
                #{user.uid}
              </span>
            </p>
            <p className="text-sm font-semibold poppins-font ">
              Profile Created :{" "}
              <span className="font-normal fredoka-font ml-3 ">
                {user.metadata.creationTime}
              </span>{" "}
            </p>
            <p className="text-sm font-semibold poppins-font ">
              Last Signed In :{" "}
              <span className="font-normal fredoka-font ml-3 ">
                {user.metadata.lastSignInTime}
              </span>{" "}
            </p>
          </div>
          <div>
            <form onSubmit={handleUpdateSubmit}>
              <fieldset className="fieldset bg-base-100 border-base-300 rounded-box w-xs border p-4">
                <h2 className="text-3xl font-bold text-center">
                  Update Profile
                </h2>

                <label className="label">Name</label>
                <input
                  name="name"
                  type="text"
                  className="input"
                  placeholder="Name"
                />

                <label className="label">Photo URL</label>
                <input
                  name="photo"
                  type="text"
                  className="input"
                  placeholder="Photo URL"
                />

                <button type="submit" className="btn btn-primary mt-4">
                  Save Changes
                </button>
              </fieldset>
            </form>
          </div>
        </div>

        <div className="mt-5 text-center">
          <Link to={`/`} className="btn btn-secondary  ">
            Back to Home
          </Link>
        </div>
      </main>
      <footer className="px-5 md:px-8">
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default Profile;
