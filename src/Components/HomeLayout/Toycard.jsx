import React from "react";
import { FaStar, FaCartPlus } from "react-icons/fa";

const ToyCard = ({ toys }) => {
  const {
    
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    availableQuantity,
    description,
    pictureURL,
  } = toys;
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow rounded-xl overflow-hidden">
      {/* Seller Info */}
      <div className="flex justify-between items-center px-5 py-3 bg-base-300">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-600">
            {sellerName[0]}
          </div>
          <div>
            <h2 className="font-semibold text-sm">{sellerName}</h2>
            <p className="text-xs text-accent">{sellerEmail}</p>
          </div>
        </div>
        <div className="flex gap-5 text-gray-600">
          <FaCartPlus />
        </div>
      </div>

      {/* Toy Title */}
      <div className="card-body">
        <h2 className="card-title text-lg font-bold">{toyName}</h2>
      </div>

      {/* Toy Image */}
      <figure className="px-5">
        <img
          src={pictureURL}
          alt={toyName}
          className="w-full h-56 object-cover rounded-xl"
        />
      </figure>

      {/* Card Body */}
      <div className="card-body">
        <p className="text-sm text-gray-700 line-clamp-4">{description}</p>
        <p className="text-sm mt-2 font-semibold">
          Price: <span className="text-orange-400">${price}</span>
        </p>

        {/* Footer */}
        <div className="flex justify-between items-center mt-4 border-t border-base-300 pt-3">
          <div className="flex items-center gap-1 text-orange-400">
            {[...Array(Math.round(rating))].map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="ml-1 text-sm font-semibold text-accent">
              {rating}
            </span>
          </div>

          <div className="flex items-center gap-2 text-accent text-sm">
            Available: {availableQuantity}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyCard;
