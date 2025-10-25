import React, { use, useState } from "react";
import { FaStar, FaCartPlus } from "react-icons/fa";
import { Link } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";

const ToyCard = ({ toys }) => {
  const {addToWishlist } = use(AuthContext);
  const [added, setAdded] = useState(false); 

  const {
    toyId,
    toyName,
 
    price,
    rating,
    availableQuantity,
    description,
    pictureURL,
  } = toys;
  const handleCartClick = () => {
    addToWishlist(toys);
    setAdded(true); 
  };

  
  return (
    <div className=" card bg-base-100  shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl rounded-xl overflow-hidden">
    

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
        <div>
            <p className="text-sm text-gray-500 line-clamp-2">
          {description}
          
        </p>
        <Link
            to={`/toy-details/${toyId}`}
            className="text-secondary font-semibold hover:underline hover:font-bold"
          >
            View More
          </Link>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-sm mt-2 font-semibold">
          Price: <span className="text-accent">${price}</span>
        </p>
     <div className="flex gap-5 text-gray-600 ">
            <FaCartPlus
        className={`cursor-pointer ${added? "text-gray-400":"text-accent"}`}
        onClick={handleCartClick}
      />
        </div>
        </div>
        
        {/* Footer */}
        <div className="flex justify-between items-center mt-4 border-t border-base-300 pt-3">
          <div className="flex items-center gap-1 text-accent">
            {[...Array(Math.round(rating))].map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="ml-1 text-sm font-semibold text-accent">
              {rating}
            </span>
          </div>

          <div className="flex items-center gap-2 text-secondary text-sm">
            Available: {availableQuantity}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToyCard;
