import React from "react";
import { FaStar } from "react-icons/fa";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { Link } from "react-router";

const ToysDetailsCard = ({ toys }) => {
  return (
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
        <div className="card-actions justify-end">
          <Link
            to={`/category/${toys.category_id}`}
            className="btn btn-secondary"
          >
            Back to Category
          </Link>
        </div>
      </div>
      
    </div>
  );
};

export default ToysDetailsCard;
