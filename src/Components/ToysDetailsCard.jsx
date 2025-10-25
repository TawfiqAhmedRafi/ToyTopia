import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { MdOutlineCancel } from "react-icons/md";
import { Link } from "react-router";
import swal from 'sweetalert';
const ToysDetailsCard = ({ toys }) => {
    const [popup , setPopup]= useState(false);
     const handleSubmit=(e)=>{
    e.preventDefault();
    
      e.target.reset();
      setPopup(false);
      swal({
  title: "Success!",
  text: "Your form has been submitted successfully 🎉",
  icon: "success",
  button: "OK",
});
  }
  return (
    <div className="relative">
    <div className="card lg:card-side bg-base-100 shadow-sm p-5 rounded-xl ">
      <figure className="md:w-[400px] shrink-0">
        <img
          className="w-full h-[400px] object-cover rounded-xl"
          src={toys.pictureURL}
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-2xl">{toys.toyName}</h2>
        <p className="text-sm fredoka-font ">
          Category :<span className="text-primary"> #{toys.subCategory}</span>{" "}
        </p>

        <div className="border-t border-dashed border-base-300"></div>

        <div className="text-[16px]">{toys.description}</div>
        <div className="border-t border-dashed border-base-300"></div>
        <div>
          <div className="text-[18px] ">
            <span className="mr-2 font-semibold poppins-font">Seller :</span>{" "}
            <span className="fredoka-font font-semibold text-secondary">
              {toys.sellerName}
            </span>
          </div>
          <div>
            <p className="text-sm poppins-font font-semibold">
              {" "}
              Contact:{" "}
              <span className="font-normal ml-2 hover:underline">
                {toys.sellerEmail}
              </span>{" "}
            </p>
          </div>
        </div>
        <div className="border-t border-dashed border-base-300"></div>
        <div>
          <p className="flex items-center gap-1 text-sm fredoka-font">
            Price : <span className="">{toys.price}</span>
            <FaBangladeshiTakaSign />{" "}
          </p>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <p className="flex items-center gap-1">
              Ratings :{" "}
              <span className="text-accent fredoka-font">{toys.rating}</span>
              <FaStar className="text-accent"></FaStar>
            </p>
          </div>
          <div>
            <p className="fredoka-font ">
              Available :{" "}
              <span className="text-secondary">{toys.availableQuantity}</span>
            </p>
          </div>
        </div>
        <div className="border-t border-dashed border-base-300"></div>
        <div className="card-actions w-full flex justify-between mt-4">
          <button onClick={()=>setPopup(true)} className="btn btn-primary">Try Now</button>
          <Link
            to={`/category/${toys.category_id}`}
            className="btn btn-secondary"
          >
            Back to Category
          </Link>
        </div>
      </div>
    </div>
{popup && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-20 rounded-2xl animate-fadeIn">
          <div className="hero bg-transparent">
            <div className="hero-content flex-col lg:flex-row-reverse w-full px-4">
              <div className="card bg-base-100 w-full max-w-md shadow-2xl relative transform animate-slideUp rounded-2xl">
                <form onSubmit={handleSubmit} className="card-body w-full">
                  <h1 className="text-4xl text-accent font-bold text-center mb-3">
                    Try now!
                  </h1>
                  <div className="absolute right-5 top-8">
                    <MdOutlineCancel
                      onClick={() => setPopup(false)}
                      className="text-red-600 text-xl cursor-pointer hover:scale-110 transition-transform duration-200"
                    />
                  </div>

                  <fieldset className="fieldset flex flex-col w-full">
                    <label className="label">Name</label>
                    <input
                      type="text"
                      className="input w-full"
                      placeholder="Name"
                      required
                    />
                    <label className="label">Email</label>
                    <input
                      type="email"
                      className="input w-full"
                      placeholder="Email"
                      required
                    />
                    
                  </fieldset>
                  <button type="submit" className="btn btn-secondary mt-4 w-full">
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

        <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out forwards;
          }

          .animate-slideUp {
            animation: slideUp 0.3s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default ToysDetailsCard;
