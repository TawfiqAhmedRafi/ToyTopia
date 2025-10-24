import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import { useLoaderData, useParams } from "react-router";
import ToysDetailsCard from "../Components/ToysDetailsCard";
import Footer from "../Components/Footer";

const ToyDetails = () => {
  const data = useLoaderData();

  const { id } = useParams();

  const [toys, setToys] = useState({});
  useEffect(() => {
    const toyDetails = data.find((singleToy) => singleToy.toyId == id);

    setToys(toyDetails);
  }, [data, id]);
  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("form Submitted")
      e.target.reset();
  }

  return (
    <div>
      <header className="py-3">
        <Navbar></Navbar>
      </header>
      <main className="w-11/12 mx-auto py-5">
        <section>
          <h2 className="font-bold text-xl md:text-2xl text-center mb-5">
            Toy Details
          </h2>
          <ToysDetailsCard toys={toys}></ToysDetailsCard>
        </section>
        <section>
          <div className="hero bg-base-100">
            <div className="hero-content flex-col lg:flex-row-reverse w-full">
              <div className="card bg-base-100 w-full lg:w-1/2 shadow-2xl">
                <form onSubmit={handleSubmit} className="card-body w-full">
                  <h1 className="text-5xl font-bold">Try now!</h1>
                  <fieldset className="fieldset flex flex-col w-full">
                    <label className="label">Email</label>
                    <input
                      type="email"
                      className="input w-full"
                      placeholder="Email"
                    />

                    <label className="label">Password</label>
                    <input
                      type="password"
                      className="input w-full"
                      placeholder="Password"
                    />
                  </fieldset>
                  <button type="submit" className="btn btn-neutral mt-4 w-full">
                    Try Now
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer></Footer>
    </div>
  );
};

export default ToyDetails;
