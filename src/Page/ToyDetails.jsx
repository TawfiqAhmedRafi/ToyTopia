import React, { useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import { useLoaderData, useParams } from 'react-router';
import ToysDetailsCard from '../Components/ToysDetailsCard';
import Footer from '../Components/Footer';

const ToyDetails = () => {
    const data = useLoaderData();
    
    const {id} = useParams();
  
    const [toys,setToys]=useState({});
    useEffect(()=>{
        const toyDetails = data.find(singleToy=>singleToy.toyId==id);

        setToys(toyDetails)
        console.log(toyDetails)
    },[data,id])
    
    return (
        <div>
            <header className='py-3'>
                 <Navbar></Navbar>
            </header>
            <main className='w-11/12 mx-auto py-5'>
            <section>
                <h2 className='font-bold text-xl md:text-2xl text-center mb-5'>Toy Details</h2>
                <ToysDetailsCard toys={toys} ></ToysDetailsCard>
            </section>

            </main>
            <Footer></Footer>
           
        </div>
    );
};

export default ToyDetails;