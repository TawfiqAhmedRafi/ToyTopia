import React from 'react';
import Navbar from '../Components/Navbar';
import Banner from '../Components/Banner';
import Footer from '../Components/Footer';
import LeftAside from '../Components/HomeLayout/LeftAside';
import { Outlet } from 'react-router';
import SliderMain from '../Components/SliderMain';





const HomeLayout = () => {
  
  
    return (
        <div className=''>
            <header>
                <Navbar></Navbar>
                
               
                
                <SliderMain></SliderMain>
                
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