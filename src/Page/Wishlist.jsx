import React, { use } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { AuthContext } from "../Provider/AuthProvider";

import WishlistToyCard from "../Components/HomeLayout/WishlistToyCard";

const Wishlist = () => {
  const { wishlist } = use(AuthContext);
  return (
    <div className="px-5 md:px-8">
      <header>
        <Navbar></Navbar>
      </header>
      <main>
        {wishlist.length === 0 ? (
          <p className="text-center mt-5 text-gray-500">No toys in wishlist</p>
        ) : (
          <div className="my-10">
            <h2 className="font-bold mb-5 text-center text-xl">
              Your Wishlist
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {wishlist.map((toy) => (
                <WishlistToyCard key={toy.toyId} toys={toy} />
              ))}
            </div>
          </div>
        )}
      </main>
      <footer>
        <Footer></Footer>
      </footer>
    </div>
  );
};
export default Wishlist;
