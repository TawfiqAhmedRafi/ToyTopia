import React, { use } from 'react';
import Navbar from '../Components/Navbar';
import Banner from '../Components/Banner';
import Footer from '../Components/Footer';
import LeftAside from '../Components/HomeLayout/LeftAside';
import { Outlet } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';


const HomeLayout = () => {
  const {user} = use(AuthContext)
  console.log(user)
    return (
        <div className=''>
            <header>
                <Navbar></Navbar>
                {
                  user && <div className='flex flex-col md:flex-row justify-between px-5 md:px-8 mt-5'>
                  <p className='text-[16px] md:text-xl font-semibold poppins-font'>Name: <span className='text-sm md:text-[16px] text-primary font-medium fredoka-font '>{user.displayName}</span> </p>
                  <p className='text-[16px] md:text-xl font-semibold poppins-font'>ID : <span className='text-sm md:text-[16px] text-secondary font-medium fredoka-font '>#{user.uid} </span> </p>
                </div>
                }
               
                <Banner></Banner>
            </header>
          <main className='grid grid-cols-1 md:grid-cols-9 gap-5 px-5 md:px-8 my-10'>
            <section className="left md:col-span-2 md:sticky md:top-0 md:h-fit">
                <LeftAside></LeftAside>
            </section>
            <section className='md:col-span-7'>
                <Outlet></Outlet>
            </section>
          </main>
          <footer className='px-5 md:px-8'>
            <Footer></Footer>
          </footer>
            
        </div>
    );
};

export default HomeLayout;